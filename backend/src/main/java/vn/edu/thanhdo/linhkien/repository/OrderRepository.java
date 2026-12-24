package vn.edu.thanhdo.linhkien.repository;

import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import vn.edu.thanhdo.linhkien.entity.Order;
import vn.edu.thanhdo.linhkien.entity.OrderStatus;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    @EntityGraph(attributePaths = {"items", "items.product", "user"})
    List<Order> findByUserIdOrderByIdDesc(Long userId);

    @EntityGraph(attributePaths = {"items", "items.product", "user"})
    Optional<Order> findByCode(String code);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select o from Order o where o.code = :code")
    Optional<Order> lockByCode(String code);

    @EntityGraph(attributePaths = "user")
    @Query("""
            select o from Order o where (:status is null or o.status = :status)
              and (lower(o.code) like :q or lower(o.receiverName) like :q or o.receiverPhone like :q)
            order by o.id desc""")
    Page<Order> search(OrderStatus status, String q, Pageable pageable);

    long countByStatus(OrderStatus status);

    @Query("select coalesce(sum(o.total), 0) from Order o where o.status = :status and o.createdAt >= :from")
    long sumTotal(OrderStatus status, LocalDateTime from);

    @Query(value = """
            select to_char(d.day, 'DD/MM') as label, coalesce(sum(o.total), 0) as revenue
            from generate_series(current_date - 13, current_date, interval '1 day') as d(day)
            left join orders o on o.created_at::date = d.day::date and o.status = 'COMPLETED'
            group by d.day order by d.day""", nativeQuery = true)
    List<DayRevenue> revenueLast14Days();

    @Query(value = """
            select i.product_name as name, sum(i.quantity) as sold, sum(i.quantity * i.unit_price) as revenue
            from order_items i join orders o on o.id = i.order_id
            where o.status = 'COMPLETED'
            group by i.product_name order by sold desc, revenue desc limit 5""", nativeQuery = true)
    List<TopProduct> topProducts();

    @Query("select o.user.id, count(o), sum(o.total) from Order o where o.user.id in :ids and o.status <> 'CANCELLED' group by o.user.id")
    List<Object[]> summaryByUsers(List<Long> ids);

    interface DayRevenue {
        String getLabel();
        long getRevenue();
    }

    interface TopProduct {
        String getName();
        long getSold();
        long getRevenue();
    }
}
