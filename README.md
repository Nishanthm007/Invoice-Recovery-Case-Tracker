# PayAssured - Invoice Recovery Case Tracker

A full-stack internal CRM application for managing clients and tracking invoice recovery cases. Built for PayAssured's B2B credit and invoice-recovery operations.

## 📋 Table of Contents
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Screenshots](#screenshots)

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **Pydantic** - Data validation
- **MySQL** - Relational database
- **Uvicorn** - ASGI server

## ✨ Features

### Client Management
- Create and manage client profiles
- Store client details (name, company, contact info)
- Email uniqueness validation

### Invoice Recovery Case Management
- Create cases linked to clients
- Track invoice details (number, amount, dates)
- Case status tracking (New, In Follow-up, Partially Paid, Closed)
- Update case status and follow-up notes
- View detailed case information

### Filtering & Sorting
- Filter cases by status
- Sort cases by due date (ascending/descending)
- Real-time updates

### User Interface
- Clean, modern, professional design
- Responsive layout
- Easy navigation
- Form validation
- Error handling with user feedback

## 📁 Project Structure

```
PayAssured/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   └── Navbar.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── CaseList.jsx
│   │   │   ├── CaseDetail.jsx
│   │   │   ├── CaseCreate.jsx
│   │   │   └── ClientCreate.jsx
│   │   ├── services/        # API integration
│   │   │   └── api.js
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   └── vite.config.js
│
├── backend/                 # FastAPI backend application
│   ├── main.py             # Main application file
│   ├── models.py           # SQLAlchemy models
│   ├── schemas.py          # Pydantic schemas
│   ├── database.py         # Database configuration
│   ├── config.py           # Application settings
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables template
│
├── db/                     # Database files
│   └── schema.sql          # Database schema
│
├── screenshots/            # Application screenshots
│   └── README.md
│
└── README.md              # This file
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.9 or higher) - [Download](https://www.python.org/)
- **MySQL** (v8.0 or higher) - [Download](https://www.mysql.com/)
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd PayAssured
```

### 2. Database Setup

#### Create MySQL Database

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE payassured;

# Exit MySQL
exit;
```

#### Run Schema

```bash
# Navigate to db folder
cd db

# Import schema
mysql -u root -p payassured < schema.sql
```

### 3. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env file and update DATABASE_URL
# DATABASE_URL=mysql+pymysql://username:password@localhost:3306/payassured
```

**Note:** Replace `username` and `password` with your MySQL credentials.

### 4. Frontend Setup

```bash
# Navigate to frontend folder
cd ../frontend

# Install dependencies
npm install
```

## 🎯 Running the Application

You need to run both backend and frontend servers.

### Start Backend Server

```bash
# From backend directory with activated virtual environment
cd backend
python main.py

# Backend will run on: http://localhost:8000
# API docs available at: http://localhost:8000/docs
```

### Start Frontend Server

```bash
# From frontend directory (in a new terminal)
cd frontend
npm run dev

# Frontend will run on: http://localhost:5173
```

### Access the Application

Open your browser and navigate to:
- **Frontend:** http://localhost:5173
- **Backend API Docs:** http://localhost:8000/docs

## 📚 API Documentation

### Client Endpoints

#### Create Client
```
POST /clients
Content-Type: application/json

{
  "client_name": "John Doe",
  "company_name": "ABC Technologies",
  "city": "Mumbai",
  "contact_person": "Jane Smith",
  "phone": "+91 9876543210",
  "email": "john@example.com"
}
```

#### List Clients
```
GET /clients
```

### Case Endpoints

#### Create Case
```
POST /cases
Content-Type: application/json

{
  "client_id": 1,
  "invoice_number": "INV-2024-001",
  "invoice_amount": 50000.00,
  "invoice_date": "2024-01-01",
  "due_date": "2024-02-01",
  "status": "New",
  "last_follow_up_notes": "Initial contact made"
}
```

#### List Cases
```
GET /cases?status=New&sort_by_due_date=asc
```

#### Get Case Details
```
GET /cases/{case_id}
```

#### Update Case
```
PATCH /cases/{case_id}
Content-Type: application/json

{
  "status": "In Follow-up",
  "last_follow_up_notes": "Follow-up call completed"
}
```

### Interactive API Documentation

FastAPI provides interactive API documentation:
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## 🗄 Database Schema

### Clients Table
```sql
CREATE TABLE clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
);
```

### Cases Table
```sql
CREATE TABLE cases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    invoice_number VARCHAR(100) NOT NULL UNIQUE,
    invoice_amount DECIMAL(15, 2) NOT NULL,
    invoice_date DATE NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    last_follow_up_notes TEXT,
    FOREIGN KEY (client_id) REFERENCES clients(id)
);
```

### Valid Status Values
- `New` - New case
- `In Follow-up` - Case under follow-up
- `Partially Paid` - Partial payment received
- `Closed` - Case closed

## 📸 Screenshots

Screenshots of the application are available in the `/screenshots` folder:

1. **Case List Page** - Main dashboard showing all cases with filters
2. **Case Detail Page** - Detailed view of a single case with update options
3. **Case Create Page** - Form to create a new recovery case
4. **Client Create Page** - Form to create a new client

## 🔧 Development Notes

### Code Quality
- Clean, maintainable code structure
- Proper error handling
- Input validation on both frontend and backend
- Responsive design
- Industry-standard practices

### Security Features
- Email uniqueness validation
- Invoice number uniqueness validation
- Foreign key constraints
- Input sanitization
- CORS configuration

## 📝 API Response Examples

### Successful Response
```json
{
  "id": 1,
  "client_id": 1,
  "invoice_number": "INV-2024-001",
  "invoice_amount": "50000.00",
  "invoice_date": "2024-01-01",
  "due_date": "2024-02-01",
  "status": "New",
  "last_follow_up_notes": "Initial contact made",
  "client": {
    "id": 1,
    "client_name": "John Doe",
    "company_name": "ABC Technologies",
    "city": "Mumbai",
    "contact_person": "Jane Smith",
    "phone": "+91 9876543210",
    "email": "john@example.com"
  }
}
```

### Error Response
```json
{
  "detail": "Client not found"
}
```

## 🐛 Troubleshooting

### Backend won't start
- Ensure MySQL is running
- Verify DATABASE_URL in .env is correct
- Check if port 8000 is available

### Frontend won't start
- Delete `node_modules` and run `npm install` again
- Check if port 5173 is available
- Ensure backend is running first

### Database connection errors
- Verify MySQL credentials
- Ensure database `payassured` exists
- Check MySQL service is running

## 👨‍💻 Author

Built as part of PayAssured Full Stack Internship Assignment

## 📄 License

This project is for internship assignment purposes.

---

**Note:** This is an internal tool simulation for educational and evaluation purposes.
