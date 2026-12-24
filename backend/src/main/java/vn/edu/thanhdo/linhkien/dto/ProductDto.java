package vn.edu.thanhdo.linhkien.dto;

import vn.edu.thanhdo.linhkien.entity.Product;

import java.util.Map;

public record ProductDto(Long id, String name, String slug, String brand, long price, Long oldPrice, int stock,
                         int warrantyMonths, String imageUrl, String description, Map<String, String> specs,
                         boolean active, Long categoryId, String categoryName, String categorySlug) {
    public static ProductDto from(Product p) {
        return new ProductDto(p.getId(), p.getName(), p.getSlug(), p.getBrand(), p.getPrice(), p.getOldPrice(),
                p.getStock(), p.getWarrantyMonths(), p.getImageUrl(), p.getDescription(), p.getSpecs(), p.isActive(),
                p.getCategory().getId(), p.getCategory().getName(), p.getCategory().getSlug());
    }
}
