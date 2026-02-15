package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.InventoryAdjustment;
import com.alldreamers.backend.repository.InventoryAdjustmentRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.UUID;

@Service
public class InventoryAdjustmentService {
    
    private final InventoryAdjustmentRepository repository;

    public InventoryAdjustmentService(InventoryAdjustmentRepository repository) {
        this.repository = repository;
    }

    public Optional<InventoryAdjustment> getAdjustmentById(UUID id) {
        return repository.findById(id);
    }
}
