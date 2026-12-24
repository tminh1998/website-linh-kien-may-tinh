package vn.edu.thanhdo.linhkien.entity;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

import java.util.LinkedHashMap;

/**
 * Đổi bảng thông số thành chuỗi JSON và ngược lại.
 * Để Hibernate tự làm thì nó gửi kiểu jsonb, PostgreSQL sẽ đảo thứ tự các dòng mỗi lần lưu.
 */
@Converter
public class SpecsConverter implements AttributeConverter<LinkedHashMap<String, String>, String> {
    private static final ObjectMapper JSON = new ObjectMapper();

    @Override
    public String convertToDatabaseColumn(LinkedHashMap<String, String> specs) {
        try {
            return JSON.writeValueAsString(specs == null ? new LinkedHashMap<>() : specs);
        } catch (JsonProcessingException e) {
            throw new IllegalArgumentException("Không ghi được thông số", e);
        }
    }

    @Override
    public LinkedHashMap<String, String> convertToEntityAttribute(String json) {
        try {
            return JSON.readValue(json, new TypeReference<>() {});
        } catch (JsonProcessingException e) {
            throw new IllegalArgumentException("Không đọc được thông số", e);
        }
    }
}
