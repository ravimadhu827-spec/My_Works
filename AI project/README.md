# CodeCoach AI – Interactive Technical Interview & Code Debugger Coach

> *"Practice Smarter. Code Better. Crack Interviews."*

A full-stack, enterprise-grade developer platform built for college students, fresh graduates, and software engineers preparing for technical interviews, practicing algorithmic coding problems, debugging complex code snippets, and attending simulated AI mock interview rounds.

---

## 🌟 Key Features

1. **Light & Dark Mode**:
   - Seamless one-click global theme switching via top navigation toggle.
   - Monaco Editor dynamically adapts between `vs-light` and `vs-dark`.
   - Recharts visual metrics, cards, borders, and controls adapt with smooth CSS variable transitions.
   - Theme choice persisted in `localStorage`.

2. **Landing Page**:
   - Modern developer SaaS hero section with live code illustration.
   - Feature breakdowns for Interview Preparation, AI Code Debugger, Coding Practice, Mock Rounds, and Performance Tracking.
   - Fully responsive design from mobile devices to desktop monitors.

3. **Secure JWT Authentication**:
   - User registration, login, profile management, and password reset workflows.
   - Passwords securely hashed with BCrypt.
   - Stateless JWT tokens and Spring Security request authorization filters.

4. **Interactive Dashboard**:
   - Real-time statistics: Questions Attempted, Questions Completed, Problems Solved, Mock Interviews Completed, Overall Diagnostic Score.
   - Weekly learning activity BarChart and subject-wise mastery progress bars.
   - Daily Coding Challenge, Continue Learning recommendations, and recent audit activity feed.
   - All statistics calculated directly from MySQL database activity without hardcoded metrics.

5. **Technical Interview Preparation**:
   - 6 Core Categories: **Core Java**, **OOP Principles**, **Advanced Java (Collections, Streams)**, **Spring Boot**, **Database & SQL**, and **Frontend React**.
   - Questions tiered across Beginner, Intermediate, and Advanced difficulties.
   - Multiple Choice Questions (MCQ) with instant feedback and conceptual explanations.
   - Question viewer includes: Show/Hide Answer, Simple Explanation, Code Example, Candidate Interview Tip, Bookmark toggle, and Completion Tracker.

6. **Coding Practice Module**:
   - 15 standard algorithmic interview challenges (String reversal, Palindromes, Fibonacci, Second Largest, Duplicate Elements, Character Frequency, Array Sorting, Armstrong numbers, etc.).
   - Integrated **Monaco Code Editor** with Java starter code.
   - Run Code vs. Submit Code against sample and hidden test cases.
   - Test case output comparison: Expected vs. Actual, execution time metrics, and sandboxed execution container badge.
   - Submission history log with celebratory confetti on accepted submissions.

7. **AI Code Debugger**:
   - Language support: **Java**, **JavaScript**, **Python**, and **SQL**.
   - Detects syntax errors, potential runtime exceptions (e.g. `NullPointerException`), and logic bugs.
   - Generates line-by-line explanation, corrected code with 1-click copy, and time/space complexity analysis.
   - Integrated with Gemini AI Neural Engine with deterministic rule-based fallbacks when an API key is unconfigured.
   - Audit trail of previous debugging sessions.

8. **AI Mock Interview Simulator**:
   - Configure Technical, HR, or Mixed interview rounds across Java, SQL, Spring Boot, React, or Full Stack.
   - Dynamic step-by-step interview questioning.
   - Candidates submit written technical responses evaluated on accuracy, missing architectural concepts, and terminology.
   - Comprehensive final scorecard out of 100 with demonstrated strengths, weaknesses, and senior engineering advice.

9. **Progress Tracking & Analytics**:
   - Dedicated analytics dashboard with Recharts 7-day daily activity chart and 4-week monthly progression curve.
   - Subject-wise progress percentages across all curriculum topics.

10. **Bookmarks & Session History**:
    - Centralized repository of bookmarked interview concepts and algorithmic coding problems.
    - Full historical audit of all coding attempts, debugging sessions, mock rounds, and mastered questions.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, React Router DOM v6, Axios, `@monaco-editor/react`, Recharts, Lucide React Icons, canvas-confetti.
- **Backend**: Java 17+, Spring Boot 3.3.5, Spring Web, Spring Data JPA, Hibernate, Spring Security, JJWT (0.12.5), Maven.
- **Database**: MySQL 8.0 (`codecoach_ai`).
- **AI Integration**: Backend AI Service with Gemini API integration and deterministic fallback engine.

---

## 🚀 Setting Up the MySQL Password Locally in Windows PowerShell

Spring Boot is configured to read the MySQL password from the `MYSQL_PASSWORD` environment variable without exposing credentials in chat or source control.

### Step 1: Set `MYSQL_PASSWORD` for Current PowerShell Session
In your Windows PowerShell window, execute:
```powershell
$env:MYSQL_PASSWORD = "YourActualMySQLPassword"
```

*(Optional) To set it permanently for your user account so it persists across terminal restarts:*
```powershell
[System.Environment]::SetEnvironmentVariable("MYSQL_PASSWORD", "YourActualMySQLPassword", "User")
```

### Step 2: Verify MySQL Connection
Run the connection verification script:
```powershell
.\test-db-connection.ps1
```
Or execute the Spring Boot database test:
```powershell
& "C:\Program Files\JetBrains\IntelliJ IDEA 2026.2.3\plugins\maven-plugin\lib\maven3\bin\mvn.cmd" test -Dtest=DatabaseConnectionTest -f backend/pom.xml
```

---

## 🏃 Running the Application

### 1. Start the Spring Boot Backend (Port 8080)
```powershell
.\run-backend.ps1
```
*The database tables will be auto-updated via `spring.jpa.hibernate.ddl-auto=update`, and initial interview questions & coding problems will be seeded idempotently.*

### 2. Start the React Frontend (Port 5173)
In a separate terminal window:
```powershell
.\run-frontend.ps1
```

Open your browser at:
👉 **`http://localhost:5173`**
