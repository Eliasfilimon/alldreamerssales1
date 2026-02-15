package com.alldreamers.backend.dto;

import java.util.UUID;

public record ProductImageDto(UUID id, UUID productId, String url, int sortOrder) {}
