# Skill Gap Analyzer – Career Skill Assessment Platform

## 📌 Project Overview

Skill Gap Analyzer is a React-based web application designed to help students and employees identify the skills they need to improve for their desired career roles.

Users can select their target job role, choose the skills they already know, and instantly view their skill gap percentage along with learning recommendations.

## 🎯 Key Features

- **Demo Login:** Access the application using any email address and password.
- **User Selection:** Supports Students and Employees.
- **Target Role Selection:** Choose from Frontend Developer, Backend Developer, and Data Analyst.
- **Skill Assessment:** Select the technical skills you already know.
- **Skill Gap Calculation:** Automatically calculates the percentage of missing skills.
- **Result Dashboard:** Displays known skills and missing skills separately.
- **Learning Recommendations:** Provides role-based suggestions to improve missing skills.
- **Analyze Again:** Allows users to perform another skill assessment.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Vite
- TypeScript (project configuration)

## ⚙️ How It Works

1. Enter an email address and password on the login page.
2. Navigate to the dashboard.
3. Select Student or Employee.
4. Enter your name and choose a target career role.
5. Select the technical skills you already know.
6. Click **Analyze My Skill Gap**.
7. View your skill gap percentage, acquired skills, missing skills, and learning recommendations.

## 📊 Skill Gap Calculation

The application calculates the skill gap using the following formula:

**Skill Gap Percentage = (Missing Skills / Total Required Skills) × 100**

## 💻 Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/ravimadhu827-spec/My_Works.git
   ```

2. Navigate to the project folder:

   ```bash
   cd My_Works/codeathon2/skill-gap-analyzer
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## 📁 Project Structure

```text
skill-gap-analyzer/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── SkillAnalyzer.jsx
│   │   └── Result.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── style.css
│
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Project Outcome

Skill Gap Analyzer provides a simple and interactive way for students and employees to understand their current skill levels, identify missing technical skills, and discover learning resources for their career development.

## 👩‍💻 Developer

Developed as a web development project using React.js and Vite.
