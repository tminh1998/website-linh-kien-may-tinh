package vn.edu.thanhdo.linhkien.service;

import java.text.Normalizer;

public final class Slugs {
    private Slugs() {}

    /** "Bộ nguồn 750W" -> "bo-nguon-750w" */
    public static String of(String text) {
        return Normalizer.normalize(text.toLowerCase().replace('đ', 'd'), Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-|-$", "");
    }
}
