package vn.edu.thanhdo.linhkien.dto;

import jakarta.validation.constraints.*;

import java.util.Map;

public record ProductRequest(
        @NotNull(message = "Chưa chọn danh mục") Long categoryId,
        @NotBlank(message = "Chưa nhập tên sản phẩm") @Size(max = 200) String name,
        @NotBlank(message = "Chưa nhập hãng") @Size(max = 60) String brand,
        @Min(value = 1000, message = "Giá bán tối thiểu 1.000đ") long price,
        Long oldPrice,
        @Min(value = 0, message = "Tồn kho không được âm") int stock,
        @Min(value = 0, message = "Bảo hành không được âm") int warrantyMonths,
        @Size(max = 255) String imageUrl,
        String description,
        Map<String, String> specs,
        boolean active) {}
