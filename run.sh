#!/bin/bash
echo "Starting Online Book Store..."
echo ""
echo "Starting Backend (Spring Boot) on port 8080..."
cd onlinebookstore && mvn spring-boot:run &
BACKEND_PID=$!

echo "Starting Frontend (React) on port 3000..."
cd ../frontend && npm start &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "Book Store is starting!"
echo "Backend: http://localhost:8080"
echo "Frontend: http://localhost:3000"
echo "========================================"
echo ""

wait

