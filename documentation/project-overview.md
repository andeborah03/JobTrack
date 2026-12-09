# JobTrack – Project Overview

## 1. Introduction

JobTrack is a full-stack web application developed to help job seekers manage and track their job applications efficiently.

The application provides a centralized dashboard where users can add job applications, monitor their application statuses, update existing records, and maintain an organized record of their job search activities.

## 2. Project Objectives

- Simplify job application management.
- Maintain application details in a centralized database.
- Track the progress of job applications.
- Provide an organized dashboard with application statistics.
- Improve the overall job search tracking experience.

## 3. Technology Stack

**Frontend**
- Angular 21
- TypeScript
- HTML
- CSS

**Backend**
- Java
- Spring Boot
- REST APIs

**Database**
- MySQL

**Development Tools**
- IntelliJ IDEA
- Visual Studio Code
- Postman

**Version Control**
- Git and GitHub

## 4. Application Modules

### 4.1 Dashboard

The dashboard provides an overview of job application records.

**Features:**
- View all job applications.
- Search applications.
- Filter applications by status.
- View application statistics.
- Update application status.
- Delete application records.

### 4.2 Application Form

The application form allows users to enter and submit new job applications.

**Features:**
- Enter company name.
- Enter job role.
- Select application date.
- Choose application status.
- Validate mandatory fields.
- Restrict future application dates.

## 5. Application Statuses

The application supports the following statuses:

- Applied
- Interview
- Rejected
- Offer
- On Hold

## 6. Application Architecture

JobTrack follows a full-stack architecture consisting of three main layers:

**Frontend (Angular)**

Provides the user interface and communicates with the backend through HTTP requests.

**Backend (Spring Boot)**

Handles application-related business logic and exposes REST API endpoints.

**Database (MySQL)**

Stores job application information.

## 7. Backend Components

The Spring Boot backend is organized into the following components:

- **Controller:** Handles incoming API requests.
- **Service:** Contains application-related business logic.
- **Repository:** Handles database operations.
- **Entity:** Represents the application database structure.
- **DTO:** Transfers application data between layers.
- **Mapper:** Converts entity objects into DTOs and vice versa.

## 8. Future Enhancements

- User authentication and authorization.
- Enhanced dashboard analytics.