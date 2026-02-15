package com.alldreamers.backend.dto;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public record PublicProductDto(
        UUID id,
        String title,
        BigDecimal price,
        String desc,
        String category,
        String brand,
        boolean inStock,
        UUID sellerId,
        List<String> images,
        double rating,
        int ratingCount
) {}
