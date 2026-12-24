package vn.edu.thanhdo.linhkien.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import vn.edu.thanhdo.linhkien.dto.CategoryDto;
import vn.edu.thanhdo.linhkien.dto.PageDto;
import vn.edu.thanhdo.linhkien.dto.ProductDto;
import vn.edu.thanhdo.linhkien.dto.ProductFilter;
import vn.edu.thanhdo.linhkien.repository.ProductRepository;
import vn.edu.thanhdo.linhkien.service.CategoryService;
import vn.edu.thanhdo.linhkien.service.ProductService;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ShopController {
    private final ProductService products;
    private final CategoryService categories;
    private final ProductRepository productRepository;

    @GetMapping("/categories")
    List<CategoryDto> categories() { return categories.list(); }

    @GetMapping("/brands")
    List<String> brands() { return productRepository.findBrands(); }

    @GetMapping("/products")
    PageDto<ProductDto> list(ProductFilter filter) { return products.search(filter, false); }

    @GetMapping("/products/{slug}")
    ProductDto detail(@PathVariable String slug) { return products.getBySlug(slug); }

    @GetMapping("/products/{slug}/related")
    List<ProductDto> related(@PathVariable String slug) { return products.related(slug); }
}
