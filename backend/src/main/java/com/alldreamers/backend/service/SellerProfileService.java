package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.SellerProfile;
import com.alldreamers.backend.repository.SellerProfileRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.UUID;

@Service
public class SellerProfileService {
    
    private final SellerProfileRepository repository;

    public SellerProfileService(SellerProfileRepository repository) {
        this.repository = repository;
    }

    public Optional<SellerProfile> getSellerById(UUID id) {
        return repository.findById(id);
    }
}
