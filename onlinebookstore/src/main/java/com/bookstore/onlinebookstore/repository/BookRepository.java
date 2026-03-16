package com.bookstore.onlinebookstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.bookstore.onlinebookstore.model.Book;
import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {
    List<Book> findByCategory(String category);
    List<Book> findByTitleContainingOrAuthorContaining(String title, String author);
    List<Book> findByStockQuantityGreaterThan(int quantity);
}

