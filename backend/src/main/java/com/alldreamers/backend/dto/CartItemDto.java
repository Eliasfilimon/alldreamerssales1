package com.alldreamers.backend.dto;

import java.util.UUID;

public record CartItemDto(UUID id, UUID productId, int quantity) {}
