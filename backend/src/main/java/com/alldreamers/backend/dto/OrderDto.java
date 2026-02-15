package com.alldreamers.backend.dto;

import java.util.List;
import java.util.UUID;
import java.time.Instant;

public record OrderDto(UUID id, UUID userId, List<OrderItemDto> items, String status, Instant createdAt) {}
