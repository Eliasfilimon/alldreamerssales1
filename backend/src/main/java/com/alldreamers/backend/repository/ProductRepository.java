package com.alldreamers.backend.repository;

import com.alldreamers.backend.domain.Product;
import com.alldreamers.backend.domain.ProductStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ProductRepository extends JpaRepository<Product, UUID> {
    List<Product> findByStatus(ProductStatus status);
    List<Product> findBySeller_Id(UUID sellerId);
}
