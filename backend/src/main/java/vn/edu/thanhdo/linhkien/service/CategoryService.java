package vn.edu.thanhdo.linhkien.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.edu.thanhdo.linhkien.dto.CategoryDto;
import vn.edu.thanhdo.linhkien.dto.CategoryRequest;
import vn.edu.thanhdo.linhkien.entity.Category;
import vn.edu.thanhdo.linhkien.exception.AppException;
import vn.edu.thanhdo.linhkien.repository.CategoryRepository;
import vn.edu.thanhdo.linhkien.repository.ProductRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {
    private final CategoryRepository categories;
    private final ProductRepository products;

    public List<CategoryDto> list() { return categories.findAllWithCount(); }

    @Transactional
    public void save(Long id, CategoryRequest r) {
        Category c = id == null ? new Category() : find(id);
        String slug = Slugs.of(r.name());
        if (categories.existsBySlugAndIdNot(slug, id == null ? 0L : id)) throw AppException.conflict("Danh mục này đã có");
        c.setName(r.name().trim());
        c.setSlug(slug);
        c.setSortOrder(r.sortOrder());
        categories.save(c);
    }

    @Transactional
    public void delete(Long id) {
        Category c = find(id);
        if (products.existsByCategoryId(id)) throw AppException.conflict("Danh mục còn sản phẩm nên chưa xoá được");
        categories.delete(c);
    }

    private Category find(Long id) {
        return categories.findById(id).orElseThrow(() -> AppException.notFound("Không tìm thấy danh mục"));
    }
}
