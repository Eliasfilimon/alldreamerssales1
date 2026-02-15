package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.*;
import com.alldreamers.backend.domain.User;
import com.alldreamers.backend.security.JwtUtil;
import com.alldreamers.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody UserRegistrationRequest req) {
        try {
            User user = userService.register(req.email(), req.password());
            Set<String> roles = user.getRoles().stream()
                    .map(Enum::name)
                    .collect(Collectors.toSet());
            String token = jwtUtil.generateToken(user.getEmail(), roles);
            return ResponseEntity.ok(new AuthResponse(token, roles));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest req) {
        return userService.findByEmail(req.email())
                .filter(u -> passwordEncoder.matches(req.password(), u.getPasswordHash()))
                .map(u -> {
                    Set<String> roles = u.getRoles().stream()
                            .map(Enum::name)
                            .collect(Collectors.toSet());
                    String token = jwtUtil.generateToken(u.getEmail(), roles);
                    return ResponseEntity.ok(new AuthResponse(token, roles));
                })
                .orElse(ResponseEntity.status(401).build());
    }
}
