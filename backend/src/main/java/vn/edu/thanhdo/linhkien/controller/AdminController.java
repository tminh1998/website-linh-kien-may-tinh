package vn.edu.thanhdo.linhkien.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import vn.edu.thanhdo.linhkien.dto.*;
import vn.edu.thanhdo.linhkien.entity.OrderStatus;
import vn.edu.thanhdo.linhkien.service.*;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {
    private final AdminService admin;
    private final ProductService products;
    private final CategoryService categories;
    private final OrderService orders;
    private final FileService files;

    @GetMapping("/dashboard")
    AdminService.Dashboard dashboard() { return admin.dashboard(); }

    @GetMapping("/products")
    PageDto<ProductDto> products(ProductFilter filter) { return products.search(filter, true); }

    @GetMapping("/products/{id}")
    ProductDto product(@PathVariable Long id) { return products.getById(id); }

    @PostMapping("/products")
    @ResponseStatus(HttpStatus.CREATED)
    ProductDto create(@Valid @RequestBody ProductRequest body) { return products.save(null, body); }

    @PutMapping("/products/{id}")
    ProductDto update(@PathVariable Long id, @Valid @RequestBody ProductRequest body) { return products.save(id, body); }

    @DeleteMapping("/products/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void hide(@PathVariable Long id) { products.hide(id); }

    @PostMapping("/images")
    Map<String, String> upload(@RequestParam MultipartFile file) throws IOException { return Map.of("url", files.saveImage(file)); }

    @PostMapping("/categories")
    @ResponseStatus(HttpStatus.CREATED)
    void createCategory(@Valid @RequestBody CategoryRequest body) { categories.save(null, body); }

    @PutMapping("/categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void updateCategory(@PathVariable Long id, @Valid @RequestBody CategoryRequest body) { categories.save(id, body); }

    @DeleteMapping("/categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void deleteCategory(@PathVariable Long id) { categories.delete(id); }

    @GetMapping("/orders")
    PageDto<OrderDto.Row> orders(@RequestParam(required = false) OrderStatus status,
                                 @RequestParam(required = false) String q, @RequestParam(defaultValue = "1") int page) {
        return orders.search(status, q, page);
    }

    @GetMapping("/orders/{code}")
    OrderDto.Detail order(@PathVariable String code) { return orders.getForAdmin(code); }

    @PutMapping("/orders/{code}/status")
    OrderDto.Detail changeStatus(@PathVariable String code, @Valid @RequestBody OrderDto.ChangeStatus body) {
        return orders.updateStatus(code, body.status());
    }

    @GetMapping("/customers")
    PageDto<AdminService.Customer> customers(@RequestParam(required = false) String q, @RequestParam(defaultValue = "1") int page) {
        return admin.customers(q, page);
    }

    @PutMapping("/customers/{id}/active")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void setActive(@PathVariable Long id, @RequestParam boolean value) { admin.setCustomerActive(id, value); }
}
