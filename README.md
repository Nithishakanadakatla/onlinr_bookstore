# Online Book Store System

A complete production-ready online bookstore application built with Spring Boot (backend) and React.js (frontend).

## Technology Stack

### Backend
- Spring Boot 3.x
- Spring Security + JWT Authentication
- Spring Data JPA
- H2 Database (in-memory for development)
- Maven

### Frontend
- React.js
- Axios
- React Router
- CSS Modules

## Project Structure

```
onlinebookstore/
├── onlinebookstore/          # Backend (Spring Boot)
│   ├── src/main/java/com/bookstore/onlinebookstore/
│   │   ├── config/          # Security configuration
│   │   ├── controller/      # REST Controllers
│   │   ├── model/           # Entity classes
│   │   ├── repository/      # JPA Repositories
│   │   ├── security/        # JWT Security
│   │   └── service/        # Business Logic
│   └── pom.xml
│
└── frontend/                # Frontend (React.js)
    ├── src/
    │   ├── components/     # React Components
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Features

### User Authentication
- User registration with role (USER/ADMIN)
- Login with JWT token authentication
- Password encryption with BCrypt

### Book Management (Admin)
- Add new books
- Update book details
- Delete books
- Manage stock quantities

### Book Browsing (User)
- View all available books
- Search books by title/author
- Filter by category
- View book details

### Shopping Cart
- Add books to cart
- Update quantity
- Remove items from cart
- View cart total

### Order System
- Place orders from cart
- View order history
- Order status tracking

### Payment System (Mock)
- Mock payment processing
- Payment status tracking

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Books
- `GET /api/books` - Get all books
- `GET /api/books/{id}` - Get book by ID
- `GET /api/books/category/{category}` - Get books by category
- `GET /api/books/search?keyword=` - Search books
- `GET /api/books/categories` - Get all categories

### Cart
- `GET /api/cart/{userId}` - Get user's cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update/{cartId}` - Update cart item
- `DELETE /api/cart/remove/{cartId}` - Remove from cart
- `DELETE /api/cart/clear/{userId}` - Clear cart

### Orders
- `POST /api/orders/place/{userId}` - Place order
- `GET /api/orders/user/{userId}` - Get user orders
- `GET /api/orders/{orderId}` - Get order by ID

### Admin
- `POST /api/admin/book` - Add new book
- `PUT /api/admin/book/{id}` - Update book
- `DELETE /api/admin/book/{id}` - Delete book
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/order/{orderId}/status` - Update order status
- `GET /api/admin/stats` - Get statistics

## How to Run

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- Maven 3.6 or higher

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd onlinebookstore/onlinebookstore
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the backend:
   ```bash
   mvn spring-boot:run
   ```

The backend will start on http://localhost:8080

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd onlinebookstore/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the frontend:
   ```bash
   npm start
   ```

The frontend will start on http://localhost:3000

## Default Admin Account

After starting the application, you can create an admin user through:
1. Register a new user with role "ADMIN"
2. Or modify the user's role directly in the database

## Sample Data

The application includes sample books. Access the test endpoint to populate:
- `GET http://localhost:8080/api/books/add-test`

## Database

The application uses H2 in-memory database. Access the console at:
- http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:onlinebookstore`
- Username: `sa`
- Password: (empty)

## Security

- JWT tokens are used for authentication
- Passwords are encrypted with BCrypt
- Role-based access control (USER/ADMIN)
- CORS enabled for frontend communication

## License

This project is for educational purposes.

