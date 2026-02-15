package com.alldreamers.backend.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record OrderItemDto(UUID id, UUID productId, int quantity, BigDecimal price) {}
