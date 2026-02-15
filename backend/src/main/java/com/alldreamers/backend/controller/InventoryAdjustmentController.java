package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.InventoryAdjustmentDto;
import com.alldreamers.backend.service.InventoryAdjustmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/inventory-adjustments")
public class InventoryAdjustmentController {
    private final InventoryAdjustmentService service;

    public InventoryAdjustmentController(InventoryAdjustmentService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    public ResponseEntity<InventoryAdjustmentDto> getAdjustment(@PathVariable UUID id) {
        return service.getAdjustmentById(id)
                .map(a -> ResponseEntity.ok(new InventoryAdjustmentDto(a.getId(), a.getProduct().getId(), a.getQuantityChange(), a.getReason(), a.getCreatedAt())))
                .orElse(ResponseEntity.notFound().build());
    }
}
