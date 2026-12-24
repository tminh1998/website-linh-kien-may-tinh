package vn.edu.thanhdo.linhkien.dto;

import jakarta.validation.constraints.*;
import vn.edu.thanhdo.linhkien.entity.User;

public final class AuthDto {
    private AuthDto() {}

    private static final String PHONE = "^0\\d{9}$";

    public record Register(
            @NotBlank(message = "Chưa nhập họ tên") @Size(max = 100) String fullName,
            @NotBlank(message = "Chưa nhập email") @Email(message = "Email không đúng định dạng") String email,
            @Pattern(regexp = PHONE, message = "Số điện thoại gồm 10 số, bắt đầu bằng 0") String phone,
            @NotNull(message = "Chưa nhập mật khẩu") @Size(min = 6, max = 60, message = "Mật khẩu từ 6 đến 60 ký tự") String password) {}

    public record Login(@NotBlank(message = "Chưa nhập email") String email,
                        @NotBlank(message = "Chưa nhập mật khẩu") String password) {}

    public record Profile(
            @NotBlank(message = "Chưa nhập họ tên") @Size(max = 100) String fullName,
            @Pattern(regexp = PHONE, message = "Số điện thoại gồm 10 số, bắt đầu bằng 0") String phone,
            @Size(max = 255) String address) {}

    public record ChangePassword(
            @NotBlank(message = "Chưa nhập mật khẩu hiện tại") String oldPassword,
            @NotNull(message = "Chưa nhập mật khẩu mới") @Size(min = 6, max = 60, message = "Mật khẩu từ 6 đến 60 ký tự") String newPassword) {}

    public record Me(Long id, String fullName, String email, String phone, String address, String role) {
        public static Me from(User u) {
            return new Me(u.getId(), u.getFullName(), u.getEmail(), u.getPhone(), u.getAddress(), u.getRole().name());
        }
    }
}
