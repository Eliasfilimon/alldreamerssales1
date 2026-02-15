package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.BannerAssetDto;
import com.alldreamers.backend.service.BannerAssetService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/banner-assets")
public class BannerAssetController {
    private final BannerAssetService service;

    public BannerAssetController(BannerAssetService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    public ResponseEntity<BannerAssetDto> getBanner(@PathVariable UUID id) {
        return service.getBannerById(id)
                .map(b -> ResponseEntity.ok(new BannerAssetDto(b.getId(), b.getUrl(), b.getAltText())))
                .orElse(ResponseEntity.notFound().build());
    }
}
