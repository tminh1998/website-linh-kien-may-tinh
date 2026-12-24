package vn.edu.thanhdo.linhkien.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.WebUtils;
import vn.edu.thanhdo.linhkien.entity.User;
import vn.edu.thanhdo.linhkien.repository.UserRepository;

import java.io.IOException;
import java.util.List;

@Component
@RequiredArgsConstructor
public class JwtCookieFilter extends OncePerRequestFilter {
    public static final String COOKIE = "lk_token";

    private final JwtService jwt;
    private final UserRepository users;

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        Cookie cookie = WebUtils.getCookie(req, COOKIE);
        if (cookie != null) {
            // Đọc lại user từ CSDL mỗi lần, nhờ vậy tài khoản vừa bị khoá sẽ mất quyền ngay
            jwt.readUserId(cookie.getValue()).flatMap(users::findById).filter(User::isActive).ifPresent(u -> {
                var roles = List.of(new SimpleGrantedAuthority("ROLE_" + u.getRole()));
                SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(u, null, roles));
            });
        }
        chain.doFilter(req, res);
    }
}
