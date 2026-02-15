package com.alldreamers.backend.dto;

import java.util.UUID;
import java.time.Instant;

public record ReviewDto(UUID id, UUID productId, UUID userId, int rating, String comment, Instant createdAt) {}
