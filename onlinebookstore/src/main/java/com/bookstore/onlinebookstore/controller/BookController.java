package com.bookstore.onlinebookstore.controller;

import com.bookstore.onlinebookstore.model.Book;
import com.bookstore.onlinebookstore.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:3000")
public class BookController {

    @Autowired
    private BookService bookService;

    // Get all books
    @GetMapping
    public ResponseEntity<List<Book>> getAllBooks() {
        List<Book> books = bookService.getAllBooks();
        return ResponseEntity.ok(books);
    }

    // Get available books (in stock)
    @GetMapping("/available")
    public ResponseEntity<List<Book>> getAvailableBooks() {
        List<Book> books = bookService.getAvailableBooks();
        return ResponseEntity.ok(books);
    }

    // Get book by ID
    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookById(@PathVariable Long id) {
        Optional<Book> book = bookService.getBookById(id);
        if (book.isPresent()) {
            return ResponseEntity.ok(book.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Get books by category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Book>> getBooksByCategory(@PathVariable String category) {
        List<Book> books = bookService.getBooksByCategory(category);
        return ResponseEntity.ok(books);
    }

    // Get all categories
    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllCategories() {
        List<String> categories = bookService.getAllCategories();
        return ResponseEntity.ok(categories);
    }

    // Search books
    @GetMapping("/search")
    public ResponseEntity<List<Book>> searchBooks(@RequestParam String keyword) {
        List<Book> books = bookService.searchBooks(keyword);
        return ResponseEntity.ok(books);
    }

    // Add new book
    @PostMapping
    public ResponseEntity<Book> addBook(@RequestBody Book book) {
        Book savedBook = bookService.saveBook(book);
        return ResponseEntity.ok(savedBook);
    }

    // Update book
    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBook(@PathVariable Long id, @RequestBody Book bookDetails) {
        Optional<Book> bookOpt = bookService.getBookById(id);
        if (bookOpt.isPresent()) {
            Book book = bookOpt.get();
            book.setTitle(bookDetails.getTitle());
            book.setAuthor(bookDetails.getAuthor());
            book.setIsbn(bookDetails.getIsbn());
            book.setCategory(bookDetails.getCategory());
            book.setDescription(bookDetails.getDescription());
            book.setPrice(bookDetails.getPrice());
            book.setStockQuantity(bookDetails.getStockQuantity());
            book.setPublisher(bookDetails.getPublisher());
            book.setPublicationYear(bookDetails.getPublicationYear());
            book.setImageUrl(bookDetails.getImageUrl());
            Book updatedBook = bookService.saveBook(book);
            return ResponseEntity.ok(updatedBook);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete book
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBook(@PathVariable Long id) {
        Optional<Book> book = bookService.getBookById(id);
        if (book.isPresent()) {
            bookService.deleteBook(id);
            return ResponseEntity.ok("Book deleted successfully!");
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Test method to add sample books
    @GetMapping("/add-test")
    public String addTestBooks() {
        // Clear existing books first
        List<Book> existingBooks = bookService.getAllBooks();
        for (Book book : existingBooks) {
            bookService.deleteBook(book.getId());
        }

        // Add sample books
        Book[] sampleBooks = {
            new Book("Java Programming Fundamentals", "James Gosling", "978-0123456789", "Programming",
                    "A comprehensive guide to Java programming basics covering syntax, OOP concepts, and best practices.", 499.99, 50),
            new Book("Python for Data Science", "John Doe", "978-0987654321", "Data Science",
                    "Learn Python programming for data analysis, machine learning, and statistical computing.", 699.99, 30),
            new Book("Web Development with React", "Jane Smith", "978-0543210987", "Web Development",
                    "Master modern web development with React, hooks, and state management.", 599.99, 40),
            new Book("Database Design Principles", "Bob Johnson", "978-0654321098", "Databases",
                    "Comprehensive guide to database design, normalization, and SQL programming.", 449.99, 25),
            new Book("Machine Learning Basics", "Alice Brown", "978-0765432109", "Machine Learning",
                    "Introduction to machine learning algorithms, neural networks, and AI concepts.", 799.99, 20),
            new Book("Cybersecurity Fundamentals", "Charlie Wilson", "978-0876543210", "Security",
                    "Essential cybersecurity concepts, encryption, and network security practices.", 649.99, 35),
            new Book("Cloud Computing Architecture", "Diana Davis", "978-0987654322", "Cloud Computing",
                    "Design and implement scalable cloud solutions using AWS, Azure, and GCP.", 749.99, 15),
            new Book("Mobile App Development", "Edward Evans", "978-1098765433", "Mobile Development",
                    "Build native and cross-platform mobile applications for iOS and Android.", 549.99, 45),
            new Book("DevOps Best Practices", "Fiona Foster", "978-2109876544", "DevOps",
                    "Implement CI/CD pipelines, containerization, and infrastructure as code.", 599.99, 28),
            new Book("UI/UX Design Principles", "George Garcia", "978-3210987655", "Design",
                    "Create intuitive user interfaces and exceptional user experiences.", 399.99, 60),
            new Book("Blockchain Technology", "Helen Harris", "978-4321098766", "Blockchain",
                    "Understanding cryptocurrency, smart contracts, and decentralized applications.", 699.99, 18),
            new Book("Artificial Intelligence Ethics", "Ian Ingram", "978-5432109877", "AI Ethics",
                    "Explore the ethical implications of AI development and deployment.", 449.99, 22)
        };

        for (Book book : sampleBooks) {
            book.setPublisher("Tech Publications Inc.");
            book.setPublicationYear(2023);
            bookService.saveBook(book);
        }

        return sampleBooks.length + " sample books added successfully!";
    }
}

