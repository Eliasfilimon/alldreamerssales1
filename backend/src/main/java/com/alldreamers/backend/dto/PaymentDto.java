package com.alldreamers.backend.dto;

import java.util.UUID;
import java.time.Instant;

public record PaymentDto(UUID id, String provider, String status, Instant paidAt) {}
