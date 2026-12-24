package vn.edu.thanhdo.linhkien.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import vn.edu.thanhdo.linhkien.entity.Role;
import vn.edu.thanhdo.linhkien.entity.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    long countByRole(Role role);

    @Query("""
            select u from User u where u.role = :role
              and (lower(u.fullName) like :q or lower(u.email) like :q or coalesce(u.phone, '') like :q)
            order by u.id desc""")
    Page<User> search(Role role, String q, Pageable pageable);
}
