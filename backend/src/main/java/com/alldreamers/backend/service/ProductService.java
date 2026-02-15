package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.Product;
import com.alldreamers.backend.domain.ProductImage;
import com.alldreamers.backend.dto.PublicProductDto;
import com.alldreamers.backend.repository.ProductImageRepository;
import com.alldreamers.backend.repository.ProductRepository;
import com.alldreamers.backend.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final ProductImageRepository imageRepository;
    private final ReviewRepository reviewRepository;

    public ProductService(ProductRepository productRepository, ProductImageRepository imageRepository, ReviewRepository reviewRepository) {
        this.productRepository = productRepository;
        this.imageRepository = imageRepository;
        this.reviewRepository = reviewRepository;
    }

    public List<PublicProductDto> getAllPublic() {
        return productRepository.findAll().stream().map(this::toPublicDto).collect(Collectors.toList());
    }

    @SuppressWarnings("null")
    public PublicProductDto getPublicById(UUID id) {
        return productRepository.findById(id).map(this::toPublicDto).orElse(null);
    }

    public List<Product> getBySeller(UUID sellerId) {
        return productRepository.findBySeller_Id(sellerId);
    }

    @SuppressWarnings("null")
    public Product save(Product product) {
        return productRepository.save(product);
    }

    @SuppressWarnings("null")
    public void delete(UUID id) {
        productRepository.deleteById(id);
    }

    private PublicProductDto toPublicDto(Product p) {
        List<ProductImage> imgs = imageRepository.findByProduct_IdOrderBySortOrderAsc(p.getId());
        var imageUrls = imgs.stream().map(ProductImage::getUrl).toList();
        var reviews = reviewRepository.findByProduct_Id(p.getId());
        double rating = 0.0;
        int ratingCount = reviews.size();
        if (ratingCount > 0) {
            rating = reviews.stream().mapToInt(r -> r.getRating()).average().orElse(0.0);
        }
        boolean inStock = p.getStock() > 0;
        return new PublicProductDto(
                p.getId(),
                p.getName(),
                p.getPrice(),
                p.getDescription(),
                p.getCategory() != null ? p.getCategory().getName() : null,
                p.getBrand(),
                inStock,
                p.getSeller() != null ? p.getSeller().getId() : null,
                imageUrls,
                rating,
                ratingCount
        );
    }
}
