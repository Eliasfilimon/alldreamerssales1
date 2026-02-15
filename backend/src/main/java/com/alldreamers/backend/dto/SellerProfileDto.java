package com.alldreamers.backend.dto;

import java.util.UUID;

public record SellerProfileDto(UUID id, UUID userId, String storeName, String description, String bannerUrl) {}
