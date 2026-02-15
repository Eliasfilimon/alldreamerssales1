package com.alldreamers.backend.controller;

import com.alldreamers.backend.domain.Product;
import com.alldreamers.backend.dto.ProductRequest;
import com.alldreamers.backend.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping({"/api/v1/products", "/products"})
public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<com.alldreamers.backend.dto.PublicProductDto> getAll() {
        return productService.getAllPublic();
    }

    @GetMapping("/{id}")
    public ResponseEntity<com.alldreamers.backend.dto.PublicProductDto> getById(@PathVariable UUID id) {
        var dto = productService.getPublicById(id);
        return dto != null ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
    }

    @GetMapping("/seller/{sellerId}")
    public List<Product> getBySeller(@PathVariable UUID sellerId) {
        return productService.getBySeller(sellerId);
    }

    @PostMapping
    public Product create(@Valid @RequestBody ProductRequest req) {
        Product p = new Product();
        p.setName(req.name());
        p.setDescription(req.description());
        p.setPrice(req.price());
        p.setStock(req.stock());
        return productService.save(p);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable UUID id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
