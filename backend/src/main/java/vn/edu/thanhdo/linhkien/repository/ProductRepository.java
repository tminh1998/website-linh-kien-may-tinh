package vn.edu.thanhdo.linhkien.repository;

import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import vn.edu.thanhdo.linhkien.entity.Product;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    @Override
    @EntityGraph(attributePaths = "category")
    Page<Product> findAll(Specification<Product> spec, Pageable pageable);

    @EntityGraph(attributePaths = "category")
    Optional<Product> findBySlugAndActiveTrue(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);

    boolean existsByCategoryId(Long categoryId);

    @Query("select distinct p.brand from Product p where p.active = true order by p.brand")
    List<String> findBrands();

    @EntityGraph(attributePaths = "category")
    List<Product> findTop4ByCategoryIdAndActiveTrueAndIdNotOrderByIdDesc(Long categoryId, Long id);

    @EntityGraph(attributePaths = "category")
    List<Product> findTop5ByActiveTrueAndStockLessThanEqualOrderByStock(int stock);

    /** Khoá các dòng sản phẩm đang được đặt. Sắp theo id để hai đơn không khoá chéo nhau. */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Product p where p.id in :ids order by p.id")
    List<Product> lockByIds(Collection<Long> ids);
}
