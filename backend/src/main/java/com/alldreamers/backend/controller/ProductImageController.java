package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.ProductImageDto;
import com.alldreamers.backend.service.ProductImageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/product-images")
public class ProductImageController {
    private final ProductImageService service;

    public ProductImageController(ProductImageService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductImageDto> getImage(@PathVariable UUID id) {
        return service.getImageById(id)
                .map(img -> ResponseEntity.ok(new ProductImageDto(img.getId(), img.getProduct().getId(), img.getUrl(), img.getSortOrder())))
                .orElse(ResponseEntity.notFound().build());
    }
}
