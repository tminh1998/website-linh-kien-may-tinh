package vn.edu.thanhdo.linhkien.dto;

import java.util.List;

public record ProductFilter(String q, String category, List<String> brand, Long minPrice, Long maxPrice,
                            Boolean inStock, String sort, Integer page, Integer size) {}
