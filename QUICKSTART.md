# PayAssured - Quick Start Guide

This guide will help you get the application running quickly.

## Prerequisites

✅ Node.js (v16+)  
✅ Python (v3.9+)  
✅ MySQL (v8.0+)  

## Quick Setup (5 steps)

### Step 1: Create MySQL Database

```bash
mysql -u root -p
CREATE DATABASE payassured;
exit;
```

### Step 2: Setup Database Schema

```bash
mysql -u root -p payassured < db/schema.sql
```

### Step 3: Setup Backend

```bash
cd backend
python -m venv venv

# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env and update your MySQL password

python main.py
```

Backend runs on: **http://localhost:8000**

### Step 4: Setup Frontend (New Terminal)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: **http://localhost:5173**

### Step 5: Open Application

Open browser: **http://localhost:5173**

## Test the Application

1. **Create a Client** - Click "New Client" in navbar
2. **Create a Case** - Click "New Case" and select the client
3. **View Cases** - See the case in the main list
4. **View Details** - Click "View Details" to see full case information
5. **Update Status** - Click "Edit Status" to update case status and notes
6. **Filter Cases** - Use status filter and date sorting

## Troubleshooting

**Backend won't start?**
- Check MySQL is running: `mysql -u root -p`
- Verify .env DATABASE_URL has correct password
- Ensure port 8000 is free

**Frontend won't connect?**
- Make sure backend is running first
- Check console for errors
- Verify API URL in browser: http://localhost:8000/docs

**Database error?**
- Verify schema was imported: `mysql -u root -p payassured -e "SHOW TABLES;"`
- Should show: clients, cases

## API Documentation

FastAPI auto-generates API docs:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Next Steps

- [ ] Create sample clients
- [ ] Create sample cases
- [ ] Test all features
- [ ] Take screenshots for submission
- [ ] Push to GitHub

---

Need help? Check the main README.md for detailed documentation.
