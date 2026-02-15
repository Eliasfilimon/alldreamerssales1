package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.ReviewDto;
import com.alldreamers.backend.service.ReviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/reviews")
public class ReviewController {
    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping("/{reviewId}")
    public ResponseEntity<ReviewDto> getReview(@PathVariable UUID reviewId) {
        return reviewService.getReviewById(reviewId)
                .map(r -> ResponseEntity.ok(new ReviewDto(r.getId(), r.getProduct().getId(), r.getUser().getId(), r.getRating(), r.getComment(), r.getCreatedAt())))
                .orElse(ResponseEntity.notFound().build());
    }
}
