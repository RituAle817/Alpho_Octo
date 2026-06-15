AlphaOcto Automation Testing Project

Overview

This repository contains automated test scripts for the "AlphaOcto Management System"using "Playwright" with "JavaScript (JS)".
The purpose of this project is to automate critical business workflows and validate system functionality through end-to-end testing.

Technology Stack
-Playwright
-JavaScript (JS)
-Node.js

About AlphaOcto

AlphaOcto is a business management platform that includes:
-LMS (Lead Management)
-HRMS (Attendance, Leave, Assets, Payroll)
-Task Management
-Appointment Management
-Company Management
-User Management
-Dashboard & Reporting

The system supports three types of accounts:

-Admin User – Manages companies and overall system operations.
-Company– Manages company users and settings.
-User Account – Performs tasks based on assigned permissions.

 Automated Test Coverage
 
Login
-Valid Login
-Invalid Password Validation
-Invalid Email Validation
-Unregistered Email Validatio

User Management
-Add User
-User Data Verification

Lead Management
-Add Lead
-Edit Lead
-Delete Lead
-Add Follow-Up
-Add Note
-Upload Files

Task Management
-Assign Task
-Assign Task to Multiple Users

Appointment Management
Create Service
Configure Service Timings
Create Customer

Project Structure
tests/
├── Login
├── User_management
├── Lead_management
├── Task_management
└── Appointment_Management

 Installation
npm install

Run Tests
Run all tests:
bash
npx playwright test

Run a specific test:
bash
npx playwright test <test-file-name>

View test report:
bash
npx playwright show-report

Author
QA Automation Testing Project for AlphaOcto using Playwright and JavaScript.
