package com.alldreamers.backend.dto;

import java.util.Set;

public record AuthResponse(String accessToken, Set<String> roles) {}
