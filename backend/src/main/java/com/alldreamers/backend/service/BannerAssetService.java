package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.BannerAsset;
import com.alldreamers.backend.repository.BannerAssetRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.UUID;

@Service
public class BannerAssetService {
    
    private final BannerAssetRepository repository;

    public BannerAssetService(BannerAssetRepository repository) {
        this.repository = repository;
    }

    public Optional<BannerAsset> getBannerById(UUID id) {
        return repository.findById(id);
    }
}
