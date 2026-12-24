package vn.edu.thanhdo.linhkien.dto;

public record CategoryDto(Long id, String name, String slug, int sortOrder, long productCount) {}
