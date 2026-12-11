# 🌿 FreshTrack – Smart Pantry Management & Food Waste Reduction System

## 📌 Project Overview

FreshTrack is a full-stack web application designed to help users manage their pantry items, monitor food expiry dates, and reduce food waste. It provides a simple and user-friendly platform to track food inventory, manage donations, and make smarter food management decisions.

The application aims to encourage responsible food consumption and promote a sustainable environment by reducing unnecessary food waste.

## 🎯 Project Objectives

- Manage daily pantry items efficiently.
- Track food expiry dates and identify expired items.
- Reduce food wastage through better inventory management.
- Encourage food donation and community sharing.
- Provide a user-friendly and responsive web application.

## ✨ Key Features

### 1. Home Page
- Modern and responsive landing page.
- Navigation to Dashboard, My Pantry, Donations, and Contact.
- Quick access to Login and Registration.

### 2. User Authentication
- User Registration with name, email, and password.
- User Login functionality.
- Password visibility toggle.
- Backend API integration for registration and login.

### 3. Dashboard
- Displays total food items.
- Shows fresh food items.
- Tracks food items that are expiring soon.
- Displays expired food items.
- Provides a quick overview of pantry inventory.

### 4. Pantry Management
- Add new food items.
- Update existing food details.
- Delete pantry items.
- Manage food name, quantity, category, and expiry date.
- Search food items.
- Automatically identify fresh, expiring, and expired items.

### 5. Food Donation Management
- Submit food donation details.
- Enter food name, quantity, expiry date, and pickup location.
- View available donations.
- Search donations by food name and location.
- Help reduce food waste through food sharing.

### 6. Contact Page
- User-friendly contact form.
- Collect name, email, subject, and message.
- Submit enquiries through backend API integration.

### 7. Responsive Design
- Clean and modern user interface.
- Responsive layouts for desktop, tablet, and mobile devices.
- Easy navigation and interactive forms.

## 🛠️ Technologies Used

**Frontend:**
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Vite

**Backend:**
- Java
- Spring Boot
- Spring Web
- REST API

**Database:**
- MySQL

**Development Tools:**
- Visual Studio Code
- IntelliJ IDEA
- Postman
- Git
- GitHub

## 🏗️ Application Architecture

FreshTrack follows a frontend-backend architecture.

- **Frontend:** React.js handles the user interface and user interactions.
- **Backend:** Spring Boot handles business logic and API requests.
- **Database:** MySQL stores user, pantry, and donation information.
- **Communication:** REST APIs connect the frontend and backend.

## 📂 Project Structure

```text
FreshTrack/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── pages/
│   │   ├── Contact.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Donations.jsx
│   │   ├── Login.jsx
│   │   ├── Pantry.jsx
│   │   └── Register.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── FoodContext.jsx
│   ├── Donation.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Installation and Setup

### Prerequisites

- Node.js
- npm
- Java JDK
- MySQL
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/ravimadhu827-spec/My_Works.git
```

### Step 2: Navigate to the Frontend Project

```bash
cd My_Works/freshtrack/FreshTrack
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Frontend

```bash
npm run dev
```

### Step 5: Start the Backend

Start the separate Spring Boot backend application on port 8080 and configure its MySQL database connection.

### Step 6: Open the Application

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🔗 Backend API Integration

The frontend communicates with the backend using REST API endpoints.

| Module | API Endpoint |
|---|---|
| Registration | `/api/auth/register` |
| Login | `/api/auth/login` |
| Pantry Items | `/api/foods` |
| Donations | `/api/donations` |
| Contact | `/api/contact` |

**Note:** The Spring Boot backend source code is maintained separately and is not included in this frontend project folder.

## 🌱 Project Outcome

FreshTrack provides an organized way to manage pantry inventory, monitor food freshness, and encourage food donations. It aims to make everyday food management easier while supporting a sustainable and waste-conscious lifestyle.

---

**Developed as a Full Stack Web Application Project.**

*FreshTrack – Good Food. Less Waste. Better Tomorrow. 🌿*