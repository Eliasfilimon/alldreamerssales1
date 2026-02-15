package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.Order;
import com.alldreamers.backend.repository.OrderRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {
    
    private final OrderRepository repository;

    public OrderService(OrderRepository repository) {
        this.repository = repository;
    }

    public Optional<Order> getOrderById(UUID orderId) {
        return repository.findById(orderId);
    }
}
