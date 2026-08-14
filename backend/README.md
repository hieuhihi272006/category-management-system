# Category Management System

## Project Description

A full-stack Category Management System built with Spring Boot and React.

The system provides authentication, role-based authorization, and CRUD operations for product categories using RESTful APIs. It uses JWT-based authentication for secure and stateless communication between frontend and backend.

---

## Tech Stack

- Backend: Java, Spring Boot, Spring Security
- Authentication: JWT (JSON Web Token)
- Database: MySQL, JPA / Hibernate
- Frontend: ReactJS (basic integration)
- Tools: Maven, Git, Postman

---

## Features

### Authentication & Authorization

- User login using JWT
- Role-based access control (Admin/User)
- Secure API endpoints using Spring Security

### Category Management

- Create category
- Update category
- Delete category
- Get category list
- Get category by ID

### System Features

- RESTful API architecture
- Stateless authentication using JWT
- Secure backend with Spring Security

---

## Project Structure

src/main/java/com/example/category
│
├── controller
├── service
├── repository
├── entity
├── dto
├── security
├── config
└── exception

---

## Database Design

- User table: id, username, password, role
- Category table: id, name, description

---

## API Endpoints

### Authentication

- POST /api/auth/login

### Category

- GET /api/categories
- GET /api/categories/{id}
- POST /api/categories
- PUT /api/categories/{id}
- DELETE /api/categories/{id}

---

## How to Run Project

### Backend

1. Clone repository
2. Configure MySQL in `application.properties`
3. Run Spring Boot application

### Frontend

1. Go to frontend folder
2. Run: npm install
3. Run: npm start

---

## Additional Features (if implemented)

- Input validation using @Valid
- Global exception handling
- Password encryption using BCrypt
- Swagger API documentation

---

## Author

Solo Project developed by Backend Developer (Spring Boot)
