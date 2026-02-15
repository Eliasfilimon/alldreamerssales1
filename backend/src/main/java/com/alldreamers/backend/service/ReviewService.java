package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.Review;
import com.alldreamers.backend.repository.ReviewRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.UUID;

@Service
public class ReviewService {
    
    private final ReviewRepository repository;

    public ReviewService(ReviewRepository repository) {
        this.repository = repository;
    }

    public Optional<Review> getReviewById(UUID id) {
        return repository.findById(id);
    }
}
