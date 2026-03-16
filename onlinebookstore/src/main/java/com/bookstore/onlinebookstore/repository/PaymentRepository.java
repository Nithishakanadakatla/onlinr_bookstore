package com.bookstore.onlinebookstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.bookstore.onlinebookstore.model.Payment;
import com.bookstore.onlinebookstore.model.Order;
import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByOrder(Order order);
    List<Payment> findByOrderUser(com.bookstore.onlinebookstore.model.User user);
}

