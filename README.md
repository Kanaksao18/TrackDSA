# 🚀 DSA Tracker

A full-stack web application designed to help students and developers track their Data Structures & Algorithms (DSA) preparation journey. The platform enables users to manage topics, monitor progress, schedule revisions, and analyze performance through an interactive dashboard.

## 📌 Features

### Authentication & Security

* JWT-based Authentication
* Secure Login & Registration
* Role-Based Access Control (RBAC)
* Password Encryption using Spring Security

### DSA Progress Tracking

* Track Topic Completion Status
* Mark Topics as Completed/In Progress
* Monitor Learning Progress
* Maintain Revision History

### Dashboard & Analytics

* Progress Visualization
* Topic Completion Statistics
* Revision Tracking Dashboard
* Performance Insights

### Topic Management

* Create, Update, Delete Topics
* Categorize DSA Subjects
* Difficulty-Based Organization
* Search and Filter Topics

### User Experience

* Responsive UI
* Modern Dashboard Design
* Mobile-Friendly Layout
* Real-Time Progress Updates

---

## 🛠️ Tech Stack

### Backend

* Java 17
* Spring Boot
* Spring Security
* Spring Data JPA
* Hibernate
* JWT Authentication
* Maven

### Frontend

* React.js
* JavaScript
* Tailwind CSS
* Axios

### Database

* PostgreSQL

### Tools & Platforms

* Git
* GitHub
* Postman

---

## 🏗️ System Architecture

Frontend (React.js)
⬇
REST APIs
⬇
Spring Boot Backend
⬇
Spring Security + JWT
⬇
PostgreSQL Database

---

## 📂 Project Structure

```text
backend/
 ├── controller/
 ├── service/
 ├── repository/
 ├── entity/
 ├── dto/
 ├── security/
 └── config/

frontend/
 ├── components/
 ├── pages/
 ├── services/
 ├── hooks/
 └── assets/
```

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/DSATracker.git
cd DSATracker
```

### Backend Setup

```bash
cd backend

mvn clean install
mvn spring-boot:run
```

### Frontend Setup

```bash
cd frontend

npm install
npm run dev
```

---

## 🔐 Environment Variables

### Backend

```properties
SPRING_DATASOURCE_URL=
SPRING_DATASOURCE_USERNAME=
SPRING_DATASOURCE_PASSWORD=
JWT_SECRET=
```

### Frontend

```env
VITE_API_URL=
```

---

## 📊 Future Enhancements

* Coding Question Tracking
* LeetCode Integration
* Contest Analytics
* AI-Based Study Recommendations
* Daily Goal Management
* Email Notifications
* Interview Preparation Module

---

## 🎯 Resume Highlights

* Developed a full-stack DSA tracking platform using Spring Boot, React.js, PostgreSQL, and JWT Authentication.
* Implemented secure role-based authentication and RESTful APIs using Spring Security and JPA.
* Designed interactive dashboards for tracking learning progress, revision schedules, and performance analytics.

---

## 👨‍💻 Author

Kanak Sao

GitHub: https://github.com/yourusername
LinkedIn: https://linkedin.com/in/yourprofile
