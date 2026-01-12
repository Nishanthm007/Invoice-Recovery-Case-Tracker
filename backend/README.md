# Backend - FastAPI with MySQL

## Prerequisites
- Python 3.8+
- MySQL Server 8.0+
- pip

## Setup Instructions

### 1. Install MySQL
Make sure MySQL is installed and running on your system.

### 2. Create Database
Run the schema file to create the database and tables:
```bash
mysql -u root -p < ../db/schema.sql
```

Or manually:
```sql
CREATE DATABASE payassured CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 4. Configure Environment Variables
Copy `.env.example` to `.env` and update with your MySQL credentials:
```bash
cp .env.example .env
```

Edit `.env`:
```
DATABASE_URL=mysql+pymysql://root:your_password@localhost:3306/payassured
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### 5. Run the Server
```bash
python main.py
```

Or with uvicorn:
```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Once running, access:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Client APIs
- `POST /clients` - Create a new client
- `GET /clients` - List all clients

### Case APIs
- `POST /cases` - Create a new case
- `GET /cases` - List all cases (with filtering and sorting)
- `GET /cases/{id}` - Get case details
- `PATCH /cases/{id}` - Update case status/notes

## Project Structure
```
backend/
├── main.py              # FastAPI application entry point
├── models.py            # SQLAlchemy models
├── schemas.py           # Pydantic schemas
├── database.py          # Database configuration
├── config.py            # Application settings
├── requirements.txt     # Python dependencies
└── .env.example         # Environment variables template
```
