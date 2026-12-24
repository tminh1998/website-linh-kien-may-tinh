package vn.edu.thanhdo.linhkien.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import vn.edu.thanhdo.linhkien.dto.CategoryDto;
import vn.edu.thanhdo.linhkien.entity.Category;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    @Query("""
            select new vn.edu.thanhdo.linhkien.dto.CategoryDto(c.id, c.name, c.slug, c.sortOrder,
                (select count(p) from Product p where p.category = c and p.active = true))
            from Category c order by c.sortOrder, c.id""")
    List<CategoryDto> findAllWithCount();

    boolean existsBySlugAndIdNot(String slug, Long id);
}
