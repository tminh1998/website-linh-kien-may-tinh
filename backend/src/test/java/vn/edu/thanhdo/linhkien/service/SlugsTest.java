package vn.edu.thanhdo.linhkien.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class SlugsTest {
    @Test
    void removesVietnameseMarks() {
        assertEquals("bo-nguon-750w", Slugs.of("Bộ nguồn 750W"));
        assertEquals("o-cung-di-dong", Slugs.of("Ổ cứng (di động)!"));
    }
}
