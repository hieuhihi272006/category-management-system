# Category Management System

A full-stack category management web application built with **Spring Boot** and **React.js**, featuring JWT-based authentication, role-based authorization, RESTful APIs, and MySQL database management.

## Overview

Category Management System is a full-stack web application designed to manage categories through a secure and structured backend system.

The project focuses on backend development with **Spring Boot**, **Spring Security**, **JPA/Hibernate**, and **MySQL**, combined with a **React.js** frontend for interacting with the backend APIs.

## Features

- User authentication with JWT
- Role-based access control (RBAC)
- Admin/User authorization
- Category CRUD operations
- RESTful API architecture
- MySQL relational database
- JPA/Hibernate entity mapping
- Secure token validation
- React.js frontend integrated with backend APIs
- Layered backend architecture

## Tech Stack

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT
- Maven

### Frontend

- React.js
- HTML5
- CSS3
- JavaScript

### Database

- MySQL

### Tools

- Git
- GitHub
- Postman
- IntelliJ IDEA / Eclipse
- Maven

## Project Structure

```text
category-management-system/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   └── test/
│   ├── pom.xml
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## Architecture

The backend follows a layered architecture to separate responsibilities between different components of the application.

```text
Client
   │
   ▼
React.js Frontend
   │
   │ HTTP / REST API
   ▼
Spring Boot Backend
   │
   ├── Controller
   │
   ├── Service
   │
   ├── Repository
   │
   └── Entity
   │
   ▼
MySQL Database
```

Authentication and authorization are handled through **Spring Security** and **JWT**.

```text
User
 │
 ▼
Login
 │
 ▼
Spring Security
 │
 ▼
JWT Token
 │
 ▼
Authenticated Requests
 │
 ▼
Role-based Authorization
```

## Authentication & Authorization

The application uses **JWT (JSON Web Token)** for stateless authentication.

The authentication flow includes:

1. User submits login credentials.
2. Backend validates the credentials.
3. Server generates a JWT token.
4. Client stores the token.
5. The token is included in subsequent API requests.
6. Spring Security validates the token.
7. Access is granted according to the user's role.

The application supports role-based access control for different types of users, including **Admin** and **User**.

## Database

The application uses **MySQL** as the relational database and **JPA/Hibernate** for object-relational mapping.

The database is designed to support category management while maintaining relationships between application entities.

## API

The backend provides RESTful APIs consumed by the React.js frontend.

Example API operations include:

```text
POST    /...
GET     /...
PUT     /...
DELETE  /...
```

> API paths may vary depending on the current backend implementation.

## Getting Started

### Prerequisites

Make sure you have installed:

- Java 17+
- Maven
- MySQL
- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/hieuhihi272006/category-management-system.git

cd category-management-system
```

### 2. Configure MySQL

Create a MySQL database for the application.

Then update the database configuration in the backend according to your local environment.

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/your_database
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 3. Run the Backend

```bash
cd backend
mvn spring-boot:run
```

The Spring Boot application will start using the configured server port.

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

If the project uses Vite, use:

```bash
npm run dev
```

### 5. Access the Application

Open the frontend URL displayed by the development server in your browser.

## Development

The project is developed with a focus on:

- Clean backend architecture
- Separation of concerns
- Secure authentication
- Role-based authorization
- RESTful API design
- Relational database design
- Frontend-backend integration

## Project Highlights

### Backend

- Built RESTful APIs using Spring Boot
- Implemented JWT authentication
- Implemented role-based authorization with Spring Security
- Designed relational database schema
- Used JPA/Hibernate for database access
- Applied layered architecture

### Frontend

- Built the user interface with React.js
- Integrated frontend with Spring Boot REST APIs
- Implemented authentication flow
- Consumed backend APIs for category management

## Future Improvements

- Add pagination and sorting
- Add advanced search and filtering
- Improve frontend UI/UX
- Add automated testing
- Add Docker support
- Add CI/CD pipeline
- Deploy the application to a cloud environment

## Author

**Lê Trung Hiếu**

GitHub:
https://github.com/hieuhihi272006
