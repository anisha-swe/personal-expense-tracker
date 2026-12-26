# Personal Expense Tracker

A full-stack expense tracking application built using **Java, Spring Boot, React, TypeScript, and MySQL**.

## Dashboard Preview

![Personal Expense Tracker Dashboard](./dashboard.png)

## Overview

Personal Expense Tracker helps users manage and track their daily expenses through an interactive dashboard. It provides REST APIs for managing expense records and stores data in a MySQL database.

## Features

- Add, view, update, and delete expenses.
- Interactive expense dashboard.
- Categorize expenses.
- Search expenses by title and category.
- Input validation and error handling.
- MySQL database integration.
- React frontend connected to Spring Boot REST APIs.

## Tech Stack

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- Maven
- REST APIs

**Frontend**
- React
- TypeScript
- Vite

**Database**
- MySQL

**Tools**
- VS Code
- Postman
- Git and GitHub

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Get all expenses |
| POST | `/api/expenses` | Add an expense |
| PUT | `/api/expenses/{id}` | Update an expense |
| DELETE | `/api/expenses/{id}` | Delete an expense |
| GET | `/api/expenses/search/category?category=Food` | Search by category |
| GET | `/api/expenses/search/title?title=Lunch` | Search by title |

## Installation and Setup

### Prerequisites
- Java 21 or later
- MySQL
- Node.js and npm

### 1. Clone the repository

```bash
git clone https://github.com/anisha-swe/personal-expense-tracker.git
cd personal-expense-tracker
```

### 2. Configure MySQL

Create a database named:

```sql
CREATE DATABASE expense_tracker;
```

Configure your database URL, username, and password in the backend's local `application.properties` file. Do not upload database credentials to GitHub.

### 3. Run the backend

```bash
cd backend
./mvnw spring-boot:run
```

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at `http://localhost:8080`.

### 4. Run the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown in your terminal (configured for `http://localhost:3000`).

## Project Structure

```text
personal-expense-tracker/
├── backend/
│   ├── src/
│   └── pom.xml
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Author

**Anisha Kumari**

GitHub: [@anisha-swe](https://github.com/anisha-swe)


