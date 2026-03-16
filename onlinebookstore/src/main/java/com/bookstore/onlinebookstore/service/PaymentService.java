package com.bookstore.onlinebookstore.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.bookstore.onlinebookstore.model.Payment;
import com.bookstore.onlinebookstore.model.Order;
import com.bookstore.onlinebookstore.repository.PaymentRepository;
import java.util.UUID;
import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    public Payment processPayment(Order order, String paymentMethod) {
        // Mock payment processing - simulate payment success
        Payment payment = new Payment(order, order.getTotalAmount(), paymentMethod);
        
        // Generate mock transaction ID
        String transactionId = "TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        payment.setTransactionId(transactionId);
        
        // Mock payment processing - always succeeds for demo
        payment.setPaymentStatus(Payment.PaymentStatus.COMPLETED);
        
        return paymentRepository.save(payment);
    }

    public Optional<Payment> getPaymentByOrder(Order order) {
        return paymentRepository.findByOrder(order);
    }

    public List<Payment> getPaymentsByUser(com.bookstore.onlinebookstore.model.User user) {
        return paymentRepository.findByOrderUser(user);
    }
}

