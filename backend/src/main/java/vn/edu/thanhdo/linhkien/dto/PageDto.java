package vn.edu.thanhdo.linhkien.dto;

import org.springframework.data.domain.Page;

import java.util.List;
import java.util.function.Function;

public record PageDto<T>(List<T> items, int page, int totalPages, long total) {
    public static <E, T> PageDto<T> of(Page<E> p, Function<E, T> map) {
        return new PageDto<>(p.getContent().stream().map(map).toList(), p.getNumber() + 1, p.getTotalPages(), p.getTotalElements());
    }
}
