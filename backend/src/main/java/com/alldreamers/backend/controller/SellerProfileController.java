package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.SellerProfileDto;
import com.alldreamers.backend.service.SellerProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/seller-profiles")
public class SellerProfileController {
    private final SellerProfileService service;

    public SellerProfileController(SellerProfileService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    public ResponseEntity<SellerProfileDto> getProfile(@PathVariable UUID id) {
        return service.getProfileById(id)
                .map(p -> ResponseEntity.ok(new SellerProfileDto(p.getId(), p.getUser().getId(), p.getStoreName(), p.getDescription(), p.getBannerUrl())))
                .orElse(ResponseEntity.notFound().build());
    }
}
