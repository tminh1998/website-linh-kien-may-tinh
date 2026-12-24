package vn.edu.thanhdo.linhkien.service;

import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.edu.thanhdo.linhkien.dto.PageDto;
import vn.edu.thanhdo.linhkien.dto.ProductDto;
import vn.edu.thanhdo.linhkien.dto.ProductFilter;
import vn.edu.thanhdo.linhkien.dto.ProductRequest;
import vn.edu.thanhdo.linhkien.entity.Product;
import vn.edu.thanhdo.linhkien.exception.AppException;
import vn.edu.thanhdo.linhkien.repository.CategoryRepository;
import vn.edu.thanhdo.linhkien.repository.ProductRepository;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductService {
    private final ProductRepository products;
    private final CategoryRepository categories;

    public PageDto<ProductDto> search(ProductFilter f, boolean admin) {
        int page = f.page() == null ? 1 : Math.max(1, f.page());
        int size = f.size() == null ? 12 : Math.clamp(f.size(), 1, 50);
        var result = products.findAll(matching(f, admin), PageRequest.of(page - 1, size, sortOf(f.sort())));
        return PageDto.of(result, ProductDto::from);
    }

    // Người dùng chọn bộ lọc nào thì mới ghép điều kiện đó vào câu truy vấn
    private Specification<Product> matching(ProductFilter f, boolean admin) {
        return (root, query, cb) -> {
            List<Predicate> and = new ArrayList<>();
            if (!admin) and.add(cb.isTrue(root.get("active")));
            if (f.q() != null && !f.q().isBlank()) {
                // tách từng từ để gõ "evo samsung" vẫn ra "SSD Samsung 860 EVO"
                for (String word : f.q().trim().toLowerCase().split("\\s+")) {
                    String like = "%" + word + "%";
                    and.add(cb.or(cb.like(cb.lower(root.get("name")), like), cb.like(cb.lower(root.get("brand")), like),
                            cb.like(cb.lower(root.get("category").get("name")), like)));
                }
            }
            if (f.category() != null && !f.category().isBlank()) and.add(cb.equal(root.get("category").get("slug"), f.category()));
            if (f.brand() != null && !f.brand().isEmpty()) and.add(root.get("brand").in(f.brand()));
            if (f.minPrice() != null) and.add(cb.ge(root.<Long>get("price"), f.minPrice()));
            if (f.maxPrice() != null) and.add(cb.le(root.<Long>get("price"), f.maxPrice()));
            if (Boolean.TRUE.equals(f.inStock())) and.add(cb.gt(root.<Integer>get("stock"), 0));
            return cb.and(and.toArray(Predicate[]::new));
        };
    }

    private Sort sortOf(String sort) {
        Sort byId = Sort.by(Sort.Direction.DESC, "id");
        return switch (sort == null ? "" : sort) {
            case "price_asc" -> Sort.by("price").and(byId);
            case "price_desc" -> Sort.by(Sort.Direction.DESC, "price").and(byId);
            case "name" -> Sort.by("name").and(byId);
            default -> byId;
        };
    }

    public ProductDto getBySlug(String slug) {
        return products.findBySlugAndActiveTrue(slug).map(ProductDto::from)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy sản phẩm"));
    }

    public List<ProductDto> related(String slug) {
        Product p = products.findBySlugAndActiveTrue(slug).orElseThrow(() -> AppException.notFound("Không tìm thấy sản phẩm"));
        return products.findTop4ByCategoryIdAndActiveTrueAndIdNotOrderByIdDesc(p.getCategory().getId(), p.getId())
                .stream().map(ProductDto::from).toList();
    }

    public ProductDto getById(Long id) { return ProductDto.from(find(id)); }

    @Transactional
    public ProductDto save(Long id, ProductRequest r) {
        if (r.oldPrice() != null && r.oldPrice() <= r.price()) throw AppException.badRequest("Giá gốc phải lớn hơn giá bán");
        Product p = id == null ? new Product() : find(id);
        p.setCategory(categories.findById(r.categoryId()).orElseThrow(() -> AppException.badRequest("Danh mục không tồn tại")));
        p.setName(r.name().trim());
        p.setBrand(r.brand().trim());
        p.setPrice(r.price());
        p.setOldPrice(r.oldPrice());
        p.setStock(r.stock());
        p.setWarrantyMonths(r.warrantyMonths());
        p.setImageUrl(r.imageUrl());
        p.setDescription(r.description());
        p.setSpecs(new LinkedHashMap<>(r.specs() == null ? Map.of() : r.specs()));
        p.setActive(r.active());
        String slug = Slugs.of(r.name());
        if (products.existsBySlugAndIdNot(slug, id == null ? 0L : id)) throw AppException.conflict("Đã có sản phẩm trùng tên");
        p.setSlug(slug);
        return ProductDto.from(products.save(p));
    }

    /** Không xoá hẳn vì đơn hàng cũ còn trỏ tới sản phẩm, chỉ ngừng bán. */
    @Transactional
    public void hide(Long id) { find(id).setActive(false); }

    private Product find(Long id) {
        return products.findById(id).orElseThrow(() -> AppException.notFound("Không tìm thấy sản phẩm"));
    }
}
