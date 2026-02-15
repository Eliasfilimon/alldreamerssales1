package com.alldreamers.backend.dto;

import java.util.List;
import java.util.UUID;

public record CartDto(UUID id, UUID userId, List<CartItemDto> items) {}
