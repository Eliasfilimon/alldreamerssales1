package com.alldreamers.backend.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.UUID;

public record ProductRequest(
        @NotBlank @Size(min=2, max=180) String name,
        @Size(max=2000) String description,
        @NotNull @DecimalMin("0.0") BigDecimal price,
        @Min(0) int stock,
        UUID categoryId
) {}
