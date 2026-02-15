package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.Cart;
import com.alldreamers.backend.repository.CartRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.UUID;

@Service
public class CartService {
    private final CartRepository cartRepository;

    public CartService(CartRepository cartRepository) {
        this.cartRepository = cartRepository;
    }

    public Optional<Cart> getCartByUserId(UUID userId) {
        return cartRepository.findByUser_Id(userId);
    }
}
