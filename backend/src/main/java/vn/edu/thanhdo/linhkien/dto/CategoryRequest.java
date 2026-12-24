package vn.edu.thanhdo.linhkien.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CategoryRequest(@NotBlank(message = "Chưa nhập tên danh mục") @Size(max = 100) String name, int sortOrder) {}
