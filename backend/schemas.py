from pydantic import BaseModel, EmailStr, field_validator
from datetime import date
from typing import Optional
from decimal import Decimal

# Client Schemas
class ClientBase(BaseModel):
    client_name: str
    company_name: str
    city: str
    contact_person: str
    phone: str
    email: EmailStr

class ClientCreate(ClientBase):
    pass

class ClientResponse(ClientBase):
    id: int

    class Config:
        from_attributes = True


# Case Schemas
class CaseBase(BaseModel):
    client_id: int
    invoice_number: str
    invoice_amount: Decimal
    invoice_date: date
    due_date: date
    status: str = "New"
    last_follow_up_notes: Optional[str] = None

    @field_validator('status')
    @classmethod
    def validate_status(cls, v):
        valid_statuses = ["New", "In Follow-up", "Partially Paid", "Closed"]
        if v not in valid_statuses:
            raise ValueError(f'Status must be one of: {", ".join(valid_statuses)}')
        return v

class CaseCreate(CaseBase):
    pass

class CaseUpdate(BaseModel):
    status: Optional[str] = None
    last_follow_up_notes: Optional[str] = None

    @field_validator('status')
    @classmethod
    def validate_status(cls, v):
        if v is not None:
            valid_statuses = ["New", "In Follow-up", "Partially Paid", "Closed"]
            if v not in valid_statuses:
                raise ValueError(f'Status must be one of: {", ".join(valid_statuses)}')
        return v

class CaseResponse(CaseBase):
    id: int
    client: ClientResponse

    class Config:
        from_attributes = True
