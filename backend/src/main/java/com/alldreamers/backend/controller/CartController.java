package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.CartDto;
import com.alldreamers.backend.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Collections;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/cart")
public class CartController {
    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<CartDto> getCart(@PathVariable UUID userId) {
        return cartService.getCartByUserId(userId)
                .map(cart -> ResponseEntity.ok(new CartDto(cart.getId(), userId, Collections.emptyList())))
                .orElse(ResponseEntity.notFound().build());
    }
}
