package vn.edu.thanhdo.linhkien.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import vn.edu.thanhdo.linhkien.config.JwtCookieFilter;
import vn.edu.thanhdo.linhkien.config.JwtService;
import vn.edu.thanhdo.linhkien.dto.AuthDto;
import vn.edu.thanhdo.linhkien.entity.User;
import vn.edu.thanhdo.linhkien.service.AuthService;

import java.time.Duration;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService auth;
    private final JwtService jwt;
    @Value("${app.cookie-secure}")
    private boolean cookieSecure;

    @PostMapping("/register")
    ResponseEntity<AuthDto.Me> register(@Valid @RequestBody AuthDto.Register body) { return signedIn(auth.register(body)); }

    @PostMapping("/login")
    ResponseEntity<AuthDto.Me> login(@Valid @RequestBody AuthDto.Login body) { return signedIn(auth.login(body)); }

    @PostMapping("/logout")
    ResponseEntity<Void> logout() {
        return ResponseEntity.noContent().header(HttpHeaders.SET_COOKIE, cookie("", Duration.ZERO)).build();
    }

    @GetMapping("/me")
    AuthDto.Me me(@AuthenticationPrincipal User user) { return AuthDto.Me.from(user); }

    @PutMapping("/me")
    AuthDto.Me update(@AuthenticationPrincipal User user, @Valid @RequestBody AuthDto.Profile body) {
        return AuthDto.Me.from(auth.updateProfile(user.getId(), body));
    }

    @PutMapping("/password")
    ResponseEntity<Void> password(@AuthenticationPrincipal User user, @Valid @RequestBody AuthDto.ChangePassword body) {
        auth.changePassword(user.getId(), body);
        return ResponseEntity.noContent().build();
    }

    private ResponseEntity<AuthDto.Me> signedIn(User u) {
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, cookie(jwt.create(u), jwt.getTtl())).body(AuthDto.Me.from(u));
    }

    // httpOnly: JavaScript trên trang không đọc được token
    private String cookie(String value, Duration age) {
        return ResponseCookie.from(JwtCookieFilter.COOKIE, value).httpOnly(true).secure(cookieSecure)
                .sameSite("Lax").path("/").maxAge(age).build().toString();
    }
}
