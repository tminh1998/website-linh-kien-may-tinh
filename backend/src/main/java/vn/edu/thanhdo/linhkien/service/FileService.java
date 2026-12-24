package vn.edu.thanhdo.linhkien.service;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import vn.edu.thanhdo.linhkien.exception.AppException;

import javax.imageio.ImageIO;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.UUID;

@Service
public class FileService {
    private static final Map<String, String> TYPES = Map.of("image/jpeg", ".jpg", "image/png", ".png");

    private final Path dir;

    public FileService(@Value("${app.upload-dir}") String dir) { this.dir = Path.of(dir).toAbsolutePath().normalize(); }

    @PostConstruct
    void init() throws IOException { Files.createDirectories(dir); }

    public String saveImage(MultipartFile file) throws IOException {
        String ext = TYPES.get(file.getContentType());
        if (ext == null) throw AppException.badRequest("Chỉ nhận ảnh JPG hoặc PNG");
        // Đuôi file có thể bị đổi tên nên thử đọc xem có đúng là ảnh không
        try (InputStream in = file.getInputStream()) {
            if (ImageIO.read(in) == null) throw AppException.badRequest("File này không phải ảnh");
        }
        String name = UUID.randomUUID() + ext;
        try (InputStream in = file.getInputStream()) {
            Files.copy(in, dir.resolve(name));
        }
        return "/api/files/" + name;
    }

    public Path getDir() { return dir; }
}
