package com.bookstore.onlinebookstore.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.bookstore.onlinebookstore.model.Cart;
import com.bookstore.onlinebookstore.model.User;
import com.bookstore.onlinebookstore.model.Book;
import com.bookstore.onlinebookstore.repository.CartRepository;
import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    public List<Cart> getCartItems(User user) {
        return cartRepository.findByUser(user);
    }

    public Cart addToCart(User user, Book book, int quantity) {
        Optional<Cart> existingCart = cartRepository.findByUserAndBook(user, book);
        if (existingCart.isPresent()) {
            Cart cart = existingCart.get();
            cart.setQuantity(cart.getQuantity() + quantity);
            return cartRepository.save(cart);
        } else {
            Cart cart = new Cart(user, book, quantity);
            return cartRepository.save(cart);
        }
    }

    public Cart updateCartItem(Long cartId, int quantity) {
        Optional<Cart> cart = cartRepository.findById(cartId);
        if (cart.isPresent()) {
            Cart cartItem = cart.get();
            cartItem.setQuantity(quantity);
            return cartRepository.save(cartItem);
        }
        return null;
    }

    public void removeFromCart(Long cartId) {
        cartRepository.deleteById(cartId);
    }

    public void clearCart(User user) {
        cartRepository.deleteByUser(user);
    }

    public double getCartTotal(User user) {
        List<Cart> cartItems = getCartItems(user);
        return cartItems.stream()
                .mapToDouble(cart -> cart.getBook().getPrice() * cart.getQuantity())
                .sum();
    }
}