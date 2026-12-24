package vn.edu.thanhdo.linhkien.exception;

import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class ErrorHandler {
    public record ErrorBody(String message, Map<String, String> fields) {}

    @ExceptionHandler(AppException.class)
    ResponseEntity<ErrorBody> app(AppException e) {
        return ResponseEntity.status(e.getStatus()).body(new ErrorBody(e.getMessage(), Map.of()));
    }

    // Trả lỗi theo từng ô nhập để giao diện hiện ngay dưới ô bị sai
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<ErrorBody> invalid(MethodArgumentNotValidException e) {
        var fields = new LinkedHashMap<String, String>();
        e.getBindingResult().getFieldErrors().forEach(f -> fields.putIfAbsent(f.getField(), f.getDefaultMessage()));
        String first = fields.values().stream().findFirst().orElse("Dữ liệu chưa hợp lệ");
        return ResponseEntity.badRequest().body(new ErrorBody(first, fields));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    ResponseEntity<ErrorBody> unreadable(HttpMessageNotReadableException e) {
        return ResponseEntity.badRequest().body(new ErrorBody("Dữ liệu gửi lên không đọc được", Map.of()));
    }

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    ResponseEntity<ErrorBody> tooLarge(MaxUploadSizeExceededException e) {
        return ResponseEntity.badRequest().body(new ErrorBody("Ảnh tối đa 5MB", Map.of()));
    }
}
