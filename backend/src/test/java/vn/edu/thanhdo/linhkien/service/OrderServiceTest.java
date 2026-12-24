package vn.edu.thanhdo.linhkien.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.edu.thanhdo.linhkien.dto.OrderDto;
import vn.edu.thanhdo.linhkien.entity.*;
import vn.edu.thanhdo.linhkien.exception.AppException;
import vn.edu.thanhdo.linhkien.repository.OrderRepository;
import vn.edu.thanhdo.linhkien.repository.ProductRepository;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyCollection;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    @Mock
    OrderRepository orders;
    @Mock
    ProductRepository products;
    @InjectMocks
    OrderService service;

    private final User user = new User();
    private final Product ram = new Product();

    @BeforeEach
    void setUp() {
        user.setId(1L);
        ram.setId(10L);
        ram.setName("RAM 16GB");
        ram.setPrice(900_000);
        ram.setStock(5);
    }

    private OrderDto.Create cart(OrderDto.Line... lines) {
        return new OrderDto.Create("Minh", "0912345678", "Hà Nội", null, PaymentMethod.COD, List.of(lines));
    }

    @Test
    @DisplayName("Đơn dưới 2 triệu tính thêm 30.000đ phí giao và trừ kho")
    void smallOrder() {
        when(products.lockByIds(anyCollection())).thenReturn(List.of(ram));
        when(orders.save(any())).thenAnswer(i -> i.getArgument(0));

        var result = service.place(user, cart(new OrderDto.Line(10L, 2)));

        assertEquals(1_800_000, result.subtotal());
        assertEquals(1_830_000, result.total());
        assertEquals(3, ram.getStock());
    }

    @Test
    @DisplayName("Đơn từ 2 triệu được miễn phí giao, dòng trùng được gộp lại")
    void freeShipping() {
        when(products.lockByIds(anyCollection())).thenReturn(List.of(ram));
        when(orders.save(any())).thenAnswer(i -> i.getArgument(0));

        var result = service.place(user, cart(new OrderDto.Line(10L, 2), new OrderDto.Line(10L, 1)));

        assertEquals(0, result.shippingFee());
        assertEquals(2_700_000, result.total());
        assertEquals(1, result.items().size());
    }

    @Test
    @DisplayName("Đặt quá số lượng trong kho thì báo lỗi, không lưu đơn")
    void notEnoughStock() {
        when(products.lockByIds(anyCollection())).thenReturn(List.of(ram));

        var e = assertThrows(AppException.class, () -> service.place(user, cart(new OrderDto.Line(10L, 6))));

        assertEquals("RAM 16GB chỉ còn 5 chiếc", e.getMessage());
        verify(orders, never()).save(any());
    }

    private Order pendingOrder() {
        Order o = new Order();
        o.setCode("LK1");
        o.setUser(user);
        OrderItem item = new OrderItem();
        item.setProduct(ram);
        item.setQuantity(2);
        o.addItem(item);
        return o;
    }

    @Test
    @DisplayName("Khách huỷ đơn thì hàng được trả lại kho")
    void cancelReturnsStock() {
        when(orders.lockByCode("LK1")).thenReturn(Optional.of(pendingOrder()));
        when(products.lockByIds(anyCollection())).thenReturn(List.of(ram));

        assertEquals(OrderStatus.CANCELLED, service.cancelByUser(1L, "LK1").status());
        assertEquals(7, ram.getStock());
    }

    @Test
    @DisplayName("Không huỷ được đơn của người khác")
    void cannotCancelOthers() {
        when(orders.lockByCode("LK1")).thenReturn(Optional.of(pendingOrder()));
        assertThrows(AppException.class, () -> service.cancelByUser(2L, "LK1"));
    }

    @Test
    @DisplayName("Trạng thái đơn không nhảy cóc")
    void statusOrder() {
        assertTrue(OrderStatus.PENDING.canChangeTo(OrderStatus.CONFIRMED));
        assertFalse(OrderStatus.PENDING.canChangeTo(OrderStatus.COMPLETED));
        assertFalse(OrderStatus.SHIPPING.canChangeTo(OrderStatus.CANCELLED));
    }
}
