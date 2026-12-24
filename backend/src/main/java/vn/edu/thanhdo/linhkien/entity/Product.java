package vn.edu.thanhdo.linhkien.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.ColumnTransformer;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;

@Entity
@Table(name = "products")
@Getter
@Setter
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    private String name;
    private String slug;
    private String brand;
    private long price;
    private Long oldPrice;
    private int stock;
    private int warrantyMonths;
    private String imageUrl;

    @Column(columnDefinition = "text")
    private String description;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "json")
    @ColumnTransformer(write = "?::json")
    private LinkedHashMap<String, String> specs = new LinkedHashMap<>();   // giữ đúng thứ tự lúc nhập

    private boolean active = true;
    private LocalDateTime createdAt = LocalDateTime.now();
}
