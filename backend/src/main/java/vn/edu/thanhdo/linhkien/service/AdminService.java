package vn.edu.thanhdo.linhkien.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.edu.thanhdo.linhkien.dto.PageDto;
import vn.edu.thanhdo.linhkien.dto.ProductDto;
import vn.edu.thanhdo.linhkien.entity.OrderStatus;
import vn.edu.thanhdo.linhkien.entity.Role;
import vn.edu.thanhdo.linhkien.entity.User;
import vn.edu.thanhdo.linhkien.exception.AppException;
import vn.edu.thanhdo.linhkien.repository.OrderRepository;
import vn.edu.thanhdo.linhkien.repository.ProductRepository;
import vn.edu.thanhdo.linhkien.repository.UserRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminService {
    private final OrderRepository orders;
    private final ProductRepository products;
    private final UserRepository users;

    public record Dashboard(long monthRevenue, long pendingOrders, long totalOrders, long customers,
                            List<OrderRepository.DayRevenue> days, List<OrderRepository.TopProduct> topProducts,
                            List<ProductDto> lowStock) {}

    public record Customer(Long id, String fullName, String email, String phone, boolean active,
                           LocalDateTime createdAt, long orderCount, long spent) {}

    public Dashboard dashboard() {
        LocalDateTime monthStart = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        return new Dashboard(
                orders.sumTotal(OrderStatus.COMPLETED, monthStart),
                orders.countByStatus(OrderStatus.PENDING),
                orders.count(),
                users.countByRole(Role.CUSTOMER),
                orders.revenueLast14Days(),
                orders.topProducts(),
                products.findTop5ByActiveTrueAndStockLessThanEqualOrderByStock(5).stream().map(ProductDto::from).toList());
    }

    public PageDto<Customer> customers(String q, int page) {
        String like = "%" + (q == null ? "" : q.trim().toLowerCase()) + "%";
        var result = users.search(Role.CUSTOMER, like, PageRequest.of(Math.max(page, 1) - 1, 10));
        Map<Long, Object[]> sums = new HashMap<>();
        orders.summaryByUsers(result.map(User::getId).getContent()).forEach(row -> sums.put((Long) row[0], row));
        return PageDto.of(result, u -> {
            Object[] s = sums.get(u.getId());
            return new Customer(u.getId(), u.getFullName(), u.getEmail(), u.getPhone(), u.isActive(), u.getCreatedAt(),
                    s == null ? 0 : (Long) s[1], s == null ? 0 : (Long) s[2]);
        });
    }

    @Transactional
    public void setCustomerActive(Long id, boolean active) {
        User u = users.findById(id).filter(x -> x.getRole() == Role.CUSTOMER)
                .orElseThrow(() -> AppException.notFound("Không tìm thấy khách hàng"));
        u.setActive(active);
    }
}
