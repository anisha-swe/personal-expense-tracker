# Personal Expense Tracker
A full-stack expense tracking application built using Java, Spring Boot, React, TypeScript, and MySQL.
## Overview
Personal Expense Tracker helps users manage and track their daily expenses through an interactive dashboard. It provides REST APIs for managing expense records and stores data in a MySQL database.
## Dashboard Preview

![Expense Tracker Dashboard](screenshots/dashboard.png)

## Tech Stack
**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST APIs
**Frontend**
- React
- TypeScript
- Vite
- HTML
- CSS
**Tools**
- VS Code
- Postman
- Git & GitHub
- MySQL Workbench

## Features

- Add new expenses
- View all expenses
- Update existing expenses
- Delete expenses
- Search expenses by category
- Search expenses by title
- Input validation
- REST API integration
- MySQL database connectivity
- Interactive expense dashboard

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Get all expenses |
| POST | `/api/expenses` | Add an expense |
| PUT | `/api/expenses/{id}` | Update an expense |
| DELETE | `/api/expenses/{id}` | Delete an expense |
| GET | `/api/expenses/search/category?category=Food` | Search by category |
| GET | `/api/expenses/search/title?title=Lunch` | Search by title |

## Project Structure

```text
personal-expense-tracker/
├── backend/
│   ├── src/
│   └── pom.xml
├── frontend/
│   ├── src/
│   └── package.json
└── .gitignore
```

## Setup and Installation

### 1. Clone the repository

```bash
git clone https://github.com/anisha-swe/personal-expense-tracker.git
```

### 2. Backend Setup

- Open the backend folder.
- Configure your MySQL database connection.
- Run:

```bash
cd backend
./mvnw spring-boot:run
```

On Windows, use:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at `http://localhost:8080`.

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Database

Create a MySQL database named:

```sql
CREATE DATABASE expense_tracker;
```

Configure database credentials locally in the backend configuration file. Do not commit passwords or secrets to GitHub.

## Author

**Anisha Kumari**

MCA Student | Java Backend Developer

GitHub: [anisha-swe](https://github.com/anisha-swe)
## Dashboard Preview

![Personal Expense Tracker Dashboard](dashboard.png)
