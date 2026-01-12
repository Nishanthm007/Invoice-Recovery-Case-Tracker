from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
from database import engine, get_db, Base
from models import Client, Case
from schemas import (
    ClientCreate, ClientResponse,
    CaseCreate, CaseResponse, CaseUpdate
)
from config import settings

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="PayAssured Invoice Recovery API",
    description="Internal CRM API for managing clients and invoice recovery cases",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_cors_origins_list(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Client Endpoints
@app.post("/clients", response_model=ClientResponse, status_code=201)
def create_client(client: ClientCreate, db: Session = Depends(get_db)):
    """
    Create a new client.
    
    - **client_name**: Name of the client
    - **company_name**: Company name
    - **city**: City location
    - **contact_person**: Contact person name
    - **phone**: Phone number
    - **email**: Email address (must be unique)
    """
    # Check if email already exists
    db_client = db.query(Client).filter(Client.email == client.email).first()
    if db_client:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    db_client = Client(**client.model_dump())
    db.add(db_client)
    db.commit()
    db.refresh(db_client)
    return db_client


@app.get("/clients", response_model=List[ClientResponse])
def list_clients(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """
    List all clients with pagination.
    
    - **skip**: Number of records to skip (default: 0)
    - **limit**: Maximum number of records to return (default: 100)
    """
    clients = db.query(Client).offset(skip).limit(limit).all()
    return clients


# Case Endpoints
@app.post("/cases", response_model=CaseResponse, status_code=201)
def create_case(case: CaseCreate, db: Session = Depends(get_db)):
    """
    Create a new invoice recovery case.
    
    - **client_id**: ID of the client (must exist)
    - **invoice_number**: Unique invoice number
    - **invoice_amount**: Invoice amount
    - **invoice_date**: Date of invoice
    - **due_date**: Payment due date
    - **status**: Case status (New, In Follow-up, Partially Paid, Closed)
    - **last_follow_up_notes**: Optional notes
    """
    # Validate client exists
    client = db.query(Client).filter(Client.id == case.client_id).first()
    if not client:
        raise HTTPException(status_code=404, detail="Client not found")
    
    # Check if invoice number already exists
    db_case = db.query(Case).filter(Case.invoice_number == case.invoice_number).first()
    if db_case:
        raise HTTPException(status_code=400, detail="Invoice number already exists")
    
    db_case = Case(**case.model_dump())
    db.add(db_case)
    db.commit()
    db.refresh(db_case)
    return db_case


@app.get("/cases", response_model=List[CaseResponse])
def list_cases(
    status: Optional[str] = Query(None, description="Filter by status"),
    sort_by_due_date: Optional[str] = Query(None, description="Sort by due date (asc or desc)"),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """
    List all cases with optional filtering and sorting.
    
    - **status**: Filter by case status
    - **sort_by_due_date**: Sort by due date (asc or desc)
    - **skip**: Number of records to skip (default: 0)
    - **limit**: Maximum number of records to return (default: 100)
    """
    query = db.query(Case)
    
    # Apply status filter
    if status:
        query = query.filter(Case.status == status)
    
    # Apply sorting
    if sort_by_due_date:
        if sort_by_due_date.lower() == "asc":
            query = query.order_by(Case.due_date.asc())
        elif sort_by_due_date.lower() == "desc":
            query = query.order_by(Case.due_date.desc())
    
    cases = query.offset(skip).limit(limit).all()
    return cases


@app.get("/cases/{case_id}", response_model=CaseResponse)
def get_case(case_id: int, db: Session = Depends(get_db)):
    """
    Get details of a specific case.
    
    - **case_id**: ID of the case
    """
    case = db.query(Case).filter(Case.id == case_id).first()
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    return case


@app.patch("/cases/{case_id}", response_model=CaseResponse)
def update_case(
    case_id: int,
    case_update: CaseUpdate,
    db: Session = Depends(get_db)
):
    """
    Update case status and/or follow-up notes.
    
    - **case_id**: ID of the case
    - **status**: New status (optional)
    - **last_follow_up_notes**: New follow-up notes (optional)
    """
    db_case = db.query(Case).filter(Case.id == case_id).first()
    if not db_case:
        raise HTTPException(status_code=404, detail="Case not found")
    
    update_data = case_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_case, field, value)
    
    db.commit()
    db.refresh(db_case)
    return db_case


@app.get("/")
def root():
    """Root endpoint with API information."""
    return {
        "message": "PayAssured Invoice Recovery API",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
