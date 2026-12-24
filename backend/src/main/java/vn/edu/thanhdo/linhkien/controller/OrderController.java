package vn.edu.thanhdo.linhkien.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import vn.edu.thanhdo.linhkien.dto.OrderDto;
import vn.edu.thanhdo.linhkien.entity.User;
import vn.edu.thanhdo.linhkien.service.OrderService;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService orders;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    OrderDto.Detail place(@AuthenticationPrincipal User user, @Valid @RequestBody OrderDto.Create body) {
        return orders.place(user, body);
    }

    @GetMapping
    List<OrderDto.Detail> mine(@AuthenticationPrincipal User user) { return orders.ofUser(user.getId()); }

    @GetMapping("/{code}")
    OrderDto.Detail detail(@AuthenticationPrincipal User user, @PathVariable String code) {
        return orders.getForUser(user.getId(), code);
    }

    @PostMapping("/{code}/cancel")
    OrderDto.Detail cancel(@AuthenticationPrincipal User user, @PathVariable String code) {
        return orders.cancelByUser(user.getId(), code);
    }
}
