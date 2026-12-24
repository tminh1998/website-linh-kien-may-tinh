package vn.edu.thanhdo.linhkien.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.edu.thanhdo.linhkien.dto.AuthDto;
import vn.edu.thanhdo.linhkien.entity.User;
import vn.edu.thanhdo.linhkien.exception.AppException;
import vn.edu.thanhdo.linhkien.repository.UserRepository;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder encoder;

    @Transactional
    public User register(AuthDto.Register r) {
        String email = r.email().trim().toLowerCase();
        if (users.existsByEmail(email)) throw AppException.conflict("Email này đã có tài khoản");
        User u = new User();
        u.setFullName(r.fullName().trim());
        u.setEmail(email);
        u.setPhone(r.phone());
        u.setPasswordHash(encoder.encode(r.password()));
        return users.save(u);
    }

    public User login(AuthDto.Login r) {
        User u = users.findByEmail(r.email().trim().toLowerCase()).orElse(null);
        // Sai email hay sai mật khẩu đều báo giống nhau, tránh để lộ email nào đã đăng ký
        if (u == null || !encoder.matches(r.password(), u.getPasswordHash()))
            throw new AppException(HttpStatus.UNAUTHORIZED, "Email hoặc mật khẩu không đúng");
        if (!u.isActive()) throw new AppException(HttpStatus.FORBIDDEN, "Tài khoản đang bị khoá");
        return u;
    }

    @Transactional
    public User updateProfile(Long userId, AuthDto.Profile r) {
        User u = users.findById(userId).orElseThrow();
        u.setFullName(r.fullName().trim());
        u.setPhone(r.phone());
        u.setAddress(r.address());
        return u;
    }

    @Transactional
    public void changePassword(Long userId, AuthDto.ChangePassword r) {
        User u = users.findById(userId).orElseThrow();
        if (!encoder.matches(r.oldPassword(), u.getPasswordHash())) throw AppException.badRequest("Mật khẩu hiện tại không đúng");
        u.setPasswordHash(encoder.encode(r.newPassword()));
    }
}
