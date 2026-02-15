package com.alldreamers.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UserRegistrationRequest(
        @Email @NotBlank String email,
        @Size(min = 8, max = 120) String password
) {}
