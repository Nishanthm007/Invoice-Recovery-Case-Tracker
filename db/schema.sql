-- Create database
CREATE DATABASE IF NOT EXISTS payassured CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE payassured;

-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    INDEX idx_email (email)
) ENGINE=InnoDB;

-- Create cases table
CREATE TABLE IF NOT EXISTS cases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    invoice_number VARCHAR(100) NOT NULL UNIQUE,
    invoice_amount DECIMAL(15, 2) NOT NULL,
    invoice_date DATE NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    last_follow_up_notes TEXT,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    INDEX idx_client_id (client_id),
    INDEX idx_status (status),
    INDEX idx_due_date (due_date),
    INDEX idx_invoice_number (invoice_number)
) ENGINE=InnoDB;

-- Add some constraints for status validation (MySQL 8.0+)
-- If using older MySQL, skip this or handle validation in application layer
ALTER TABLE cases ADD CONSTRAINT chk_status 
CHECK (status IN ('New', 'In Follow-up', 'Partially Paid', 'Closed'));
