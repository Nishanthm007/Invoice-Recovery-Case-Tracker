-- Sample Data for Testing PayAssured Application
-- Run this after creating the schema to have some test data

USE payassured;

-- Insert sample clients
INSERT INTO clients (client_name, company_name, city, contact_person, phone, email) VALUES
('Rajesh Kumar', 'Tech Solutions Pvt Ltd', 'Mumbai', 'Priya Sharma', '+91 9876543210', 'rajesh@techsolutions.com'),
('Anita Desai', 'Global Traders Inc', 'Delhi', 'Vikram Singh', '+91 9876543211', 'anita@globaltraders.com'),
('Suresh Patel', 'Innovative Systems', 'Bangalore', 'Meera Reddy', '+91 9876543212', 'suresh@innovative.com'),
('Kavita Mehta', 'Prime Exports Ltd', 'Pune', 'Rahul Verma', '+91 9876543213', 'kavita@primeexports.com'),
('Amit Shah', 'Digital Services Corp', 'Hyderabad', 'Sneha Gupta', '+91 9876543214', 'amit@digitalservices.com');

-- Insert sample cases
INSERT INTO cases (client_id, invoice_number, invoice_amount, invoice_date, due_date, status, last_follow_up_notes) VALUES
(1, 'INV-2024-001', 150000.00, '2024-01-15', '2024-02-15', 'New', 'Initial invoice sent. Awaiting first contact.'),
(1, 'INV-2024-002', 75000.00, '2024-01-20', '2024-02-20', 'In Follow-up', 'Called client on Jan 25. Promised payment by Feb 10.'),
(2, 'INV-2024-003', 250000.00, '2024-01-10', '2024-02-10', 'Partially Paid', 'Received 100000 on Feb 1. Remaining 150000 pending.'),
(2, 'INV-2024-004', 50000.00, '2024-01-25', '2024-02-25', 'New', 'Invoice generated. First follow-up scheduled for Feb 5.'),
(3, 'INV-2024-005', 180000.00, '2024-01-05', '2024-02-05', 'In Follow-up', 'Multiple calls made. Client facing cash flow issues.'),
(3, 'INV-2024-006', 95000.00, '2023-12-20', '2024-01-20', 'Closed', 'Full payment received on Jan 18. Case closed successfully.'),
(4, 'INV-2024-007', 320000.00, '2024-01-12', '2024-02-12', 'In Follow-up', 'Legal notice prepared. Awaiting client response.'),
(4, 'INV-2024-008', 45000.00, '2024-01-28', '2024-02-28', 'New', 'New case. Initial contact pending.'),
(5, 'INV-2024-009', 210000.00, '2023-12-15', '2024-01-15', 'Partially Paid', 'Received 150000. Following up for remaining 60000.'),
(5, 'INV-2024-010', 125000.00, '2024-01-22', '2024-02-22', 'In Follow-up', 'Client requested payment extension till March 1.');

-- Verify data
SELECT 'Clients Created:' AS Info, COUNT(*) AS Count FROM clients;
SELECT 'Cases Created:' AS Info, COUNT(*) AS Count FROM cases;

-- Show sample data
SELECT 
    c.invoice_number,
    cl.client_name,
    cl.company_name,
    c.invoice_amount,
    c.due_date,
    c.status
FROM cases c
JOIN clients cl ON c.client_id = cl.id
ORDER BY c.due_date;
