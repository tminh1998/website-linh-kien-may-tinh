package vn.edu.thanhdo.linhkien.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String fullName;
    private String email;
    private String passwordHash;
    private String phone;
    private String address;
    @Enumerated(EnumType.STRING)
    private Role role = Role.CUSTOMER;
    private boolean active = true;
    private LocalDateTime createdAt = LocalDateTime.now();
}
