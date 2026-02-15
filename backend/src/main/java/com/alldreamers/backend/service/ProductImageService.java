package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.ProductImage;
import com.alldreamers.backend.repository.ProductImageRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.UUID;

@Service
public class ProductImageService {
    
    private final ProductImageRepository repository;

    public ProductImageService(ProductImageRepository repository) {
        this.repository = repository;
    }

    public Optional<ProductImage> getImageById(UUID id) {
        return repository.findById(id);
    }
}
