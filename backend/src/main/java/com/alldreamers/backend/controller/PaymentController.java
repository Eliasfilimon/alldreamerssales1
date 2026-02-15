package com.alldreamers.backend.controller;

import com.alldreamers.backend.dto.PaymentDto;
import com.alldreamers.backend.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {
    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @GetMapping("/{paymentId}")
    public ResponseEntity<PaymentDto> getPayment(@PathVariable UUID paymentId) {
        return paymentService.getPaymentById(paymentId)
                .map(p -> ResponseEntity.ok(new PaymentDto(p.getId(), p.getProvider(), p.getStatus(), p.getPaidAt())))
                .orElse(ResponseEntity.notFound().build());
    }
}
