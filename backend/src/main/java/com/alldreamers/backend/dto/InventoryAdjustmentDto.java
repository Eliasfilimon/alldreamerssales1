package com.alldreamers.backend.dto;

import java.util.UUID;
import java.time.Instant;

public record InventoryAdjustmentDto(UUID id, UUID productId, int quantityChange, String reason, Instant createdAt) {}
