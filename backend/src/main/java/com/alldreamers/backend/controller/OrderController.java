package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.OrderDto;
import com.alldreamers.backend.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Collections;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderDto> getOrder(@PathVariable UUID orderId) {
        return orderService.getOrderById(orderId)
                .map(order -> ResponseEntity.ok(new OrderDto(order.getId(), order.getUser().getId(), Collections.emptyList(), order.getStatus(), order.getCreatedAt())))
                .orElse(ResponseEntity.notFound().build());
    }
}
