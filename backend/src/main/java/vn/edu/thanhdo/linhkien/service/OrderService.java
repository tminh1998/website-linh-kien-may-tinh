package vn.edu.thanhdo.linhkien.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.edu.thanhdo.linhkien.dto.OrderDto;
import vn.edu.thanhdo.linhkien.dto.PageDto;
import vn.edu.thanhdo.linhkien.entity.*;
import vn.edu.thanhdo.linhkien.exception.AppException;
import vn.edu.thanhdo.linhkien.repository.OrderRepository;
import vn.edu.thanhdo.linhkien.repository.ProductRepository;

import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class OrderService {
    static final long SHIPPING_FEE = 30_000;
    static final long FREE_SHIP_FROM = 2_000_000;

    private static final SecureRandom RANDOM = new SecureRandom();
    private static final String CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    private final OrderRepository orders;
    private final ProductRepository products;

    @Transactional
    public OrderDto.Detail place(User user, OrderDto.Create r) {
        // Gộp dòng trùng sản phẩm lại rồi mới kiểm tra kho
        Map<Long, Integer> wanted = new TreeMap<>();
        r.items().forEach(i -> wanted.merge(i.productId(), i.quantity(), Integer::sum));

        Map<Long, Product> locked = products.lockByIds(wanted.keySet()).stream()
                .collect(Collectors.toMap(Product::getId, p -> p));

        Order order = new Order();
        long subtotal = 0;
        for (var line : wanted.entrySet()) {
            Product p = locked.get(line.getKey());
            int qty = line.getValue();
            if (p == null || !p.isActive()) throw AppException.conflict("Có sản phẩm trong giỏ đã ngừng bán");
            if (p.getStock() < qty) throw AppException.conflict(p.getName() + " chỉ còn " + p.getStock() + " chiếc");
            p.setStock(p.getStock() - qty);

            OrderItem item = new OrderItem();
            item.setProduct(p);
            item.setProductName(p.getName());
            item.setUnitPrice(p.getPrice());   // lấy giá trong CSDL, không tin giá trình duyệt gửi lên
            item.setQuantity(qty);
            order.addItem(item);
            subtotal += p.getPrice() * qty;
        }

        long fee = subtotal >= FREE_SHIP_FROM ? 0 : SHIPPING_FEE;
        order.setCode(newCode());
        order.setUser(user);
        order.setReceiverName(r.receiverName().trim());
        order.setReceiverPhone(r.receiverPhone());
        order.setShippingAddress(r.shippingAddress().trim());
        order.setNote(r.note());
        order.setPaymentMethod(r.paymentMethod());
        order.setSubtotal(subtotal);
        order.setShippingFee(fee);
        order.setTotal(subtotal + fee);
        return OrderDto.Detail.from(orders.save(order));
    }

    private String newCode() {
        StringBuilder sb = new StringBuilder("LK").append(LocalDate.now().format(DateTimeFormatter.ofPattern("yyMMdd")));
        for (int i = 0; i < 5; i++) sb.append(CODE_CHARS.charAt(RANDOM.nextInt(CODE_CHARS.length())));
        return sb.toString();
    }

    public List<OrderDto.Detail> ofUser(Long userId) {
        return orders.findByUserIdOrderByIdDesc(userId).stream().map(OrderDto.Detail::from).toList();
    }

    public OrderDto.Detail getForUser(Long userId, String code) {
        return OrderDto.Detail.from(ownedBy(userId, orders.findByCode(code).orElse(null)));
    }

    @Transactional
    public OrderDto.Detail cancelByUser(Long userId, String code) {
        Order o = ownedBy(userId, orders.lockByCode(code).orElse(null));
        if (o.getStatus() != OrderStatus.PENDING) throw AppException.conflict("Đơn đã được xác nhận, bạn vui lòng gọi cửa hàng để huỷ");
        changeStatus(o, OrderStatus.CANCELLED);
        return OrderDto.Detail.from(o);
    }

    // Đơn của người khác cũng trả về "không tìm thấy" để không ai dò được mã đơn
    private Order ownedBy(Long userId, Order o) {
        if (o == null || !o.getUser().getId().equals(userId)) throw AppException.notFound("Không tìm thấy đơn hàng");
        return o;
    }

    public PageDto<OrderDto.Row> search(OrderStatus status, String q, int page) {
        String like = "%" + (q == null ? "" : q.trim().toLowerCase()) + "%";
        return PageDto.of(orders.search(status, like, PageRequest.of(Math.max(page, 1) - 1, 10)), OrderDto.Row::from);
    }

    public OrderDto.Detail getForAdmin(String code) {
        return OrderDto.Detail.from(orders.findByCode(code).orElseThrow(() -> AppException.notFound("Không tìm thấy đơn hàng")));
    }

    @Transactional
    public OrderDto.Detail updateStatus(String code, OrderStatus next) {
        Order o = orders.lockByCode(code).orElseThrow(() -> AppException.notFound("Không tìm thấy đơn hàng"));
        if (!o.getStatus().canChangeTo(next)) throw AppException.conflict("Không chuyển được sang trạng thái này");
        changeStatus(o, next);
        return OrderDto.Detail.from(o);
    }

    private void changeStatus(Order o, OrderStatus next) {
        if (next == OrderStatus.CANCELLED) {
            // huỷ đơn thì trả hàng về kho
            Map<Long, Integer> qty = o.getItems().stream()
                    .collect(Collectors.toMap(i -> i.getProduct().getId(), OrderItem::getQuantity, Integer::sum));
            products.lockByIds(qty.keySet()).forEach(p -> p.setStock(p.getStock() + qty.get(p.getId())));
        }
        o.setStatus(next);
        o.setUpdatedAt(LocalDateTime.now());
    }
}
