package com.alldreamers.backend.repository;

import com.alldreamers.backend.domain.InventoryAdjustment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface InventoryAdjustmentRepository extends JpaRepository<InventoryAdjustment, UUID> {
    List<InventoryAdjustment> findByProduct_Id(UUID productId);
}
