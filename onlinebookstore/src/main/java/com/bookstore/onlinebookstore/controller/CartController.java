package com.bookstore.onlinebookstore.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.bookstore.onlinebookstore.model.Cart;
import com.bookstore.onlinebookstore.model.User;
import com.bookstore.onlinebookstore.model.Book;
import com.bookstore.onlinebookstore.service.CartService;
import com.bookstore.onlinebookstore.service.UserService;
import com.bookstore.onlinebookstore.service.BookService;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private UserService userService;

    @Autowired
    private BookService bookService;

    @GetMapping("/{userId}")
    public ResponseEntity<?> getCart(@PathVariable Long userId) {
        Optional<User> user = userService.findById(userId);
        if (user.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        List<Cart> cartItems = cartService.getCartItems(user.get());
        double total = cartService.getCartTotal(user.get());

        Map<String, Object> response = Map.of(
            "cartItems", cartItems,
            "total", total
        );

        return ResponseEntity.ok(response);
    }

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody Map<String, Object> request) {
        try {
            Long userId = Long.valueOf(request.get("userId").toString());
            Long bookId = Long.valueOf(request.get("bookId").toString());
            int quantity = Integer.valueOf(request.get("quantity").toString());

            Optional<User> user = userService.findById(userId);
            Optional<Book> book = bookService.getBookById(bookId);

            if (user.isEmpty() || book.isEmpty()) {
                return ResponseEntity.badRequest().body("User or book not found");
            }

            Cart cartItem = cartService.addToCart(user.get(), book.get(), quantity);
            return ResponseEntity.ok(cartItem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to add to cart: " + e.getMessage());
        }
    }

    @PutMapping("/update/{cartId}")
    public ResponseEntity<?> updateCartItem(@PathVariable Long cartId, @RequestBody Map<String, Integer> request) {
        int quantity = request.get("quantity");
        Cart updatedCart = cartService.updateCartItem(cartId, quantity);

        if (updatedCart != null) {
            return ResponseEntity.ok(updatedCart);
        } else {
            return ResponseEntity.badRequest().body("Cart item not found");
        }
    }

    @DeleteMapping("/remove/{cartId}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long cartId) {
        cartService.removeFromCart(cartId);
        return ResponseEntity.ok("Item removed from cart");
    }

    @DeleteMapping("/clear/{userId}")
    public ResponseEntity<?> clearCart(@PathVariable Long userId) {
        Optional<User> user = userService.findById(userId);
        if (user.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        cartService.clearCart(user.get());
        return ResponseEntity.ok("Cart cleared");
    }
}