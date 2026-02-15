package com.alldreamers.backend.service;

import com.alldreamers.backend.domain.Payment;
import com.alldreamers.backend.repository.PaymentRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.UUID;

@Service
public class PaymentService {
    
    private final PaymentRepository repository;

    public PaymentService(PaymentRepository repository) {
        this.repository = repository;
    }

    public Optional<Payment> getPaymentById(UUID id) {
        return repository.findById(id);
    }
}
