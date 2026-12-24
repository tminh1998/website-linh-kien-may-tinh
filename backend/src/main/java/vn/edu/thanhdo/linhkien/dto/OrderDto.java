package vn.edu.thanhdo.linhkien.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import vn.edu.thanhdo.linhkien.entity.Order;
import vn.edu.thanhdo.linhkien.entity.OrderStatus;
import vn.edu.thanhdo.linhkien.entity.PaymentMethod;

import java.time.LocalDateTime;
import java.util.List;

public final class OrderDto {
    private OrderDto() {}

    public record Line(@NotNull Long productId, @Min(value = 1, message = "Số lượng phải từ 1") @Max(value = 20, message = "Mỗi sản phẩm mua tối đa 20 chiếc") int quantity) {}

    public record Create(
            @NotBlank(message = "Chưa nhập người nhận") @Size(max = 100) String receiverName,
            @NotNull(message = "Chưa nhập số điện thoại") @Pattern(regexp = "^0\\d{9}$", message = "Số điện thoại gồm 10 số, bắt đầu bằng 0") String receiverPhone,
            @NotBlank(message = "Chưa nhập địa chỉ giao hàng") @Size(max = 255) String shippingAddress,
            @Size(max = 500) String note,
            @NotNull(message = "Chưa chọn cách thanh toán") PaymentMethod paymentMethod,
            @NotEmpty(message = "Giỏ hàng đang trống") List<@Valid Line> items) {}

    public record ChangeStatus(@NotNull OrderStatus status) {}

    public record Item(Long productId, String slug, String name, String imageUrl, long unitPrice, int quantity) {}

    public record Detail(String code, String customerEmail, String receiverName, String receiverPhone, String shippingAddress,
                         String note, PaymentMethod paymentMethod, OrderStatus status, long subtotal, long shippingFee,
                         long total, LocalDateTime createdAt, List<Item> items) {
        public static Detail from(Order o) {
            var items = o.getItems().stream().map(i -> new Item(i.getProduct().getId(), i.getProduct().getSlug(),
                    i.getProductName(), i.getProduct().getImageUrl(), i.getUnitPrice(), i.getQuantity())).toList();
            return new Detail(o.getCode(), o.getUser().getEmail(), o.getReceiverName(), o.getReceiverPhone(), o.getShippingAddress(),
                    o.getNote(), o.getPaymentMethod(), o.getStatus(), o.getSubtotal(), o.getShippingFee(), o.getTotal(),
                    o.getCreatedAt(), items);
        }
    }

    public record Row(String code, String receiverName, String receiverPhone, long total, PaymentMethod paymentMethod,
                      OrderStatus status, LocalDateTime createdAt) {
        public static Row from(Order o) {
            return new Row(o.getCode(), o.getReceiverName(), o.getReceiverPhone(), o.getTotal(), o.getPaymentMethod(), o.getStatus(), o.getCreatedAt());
        }
    }
}
