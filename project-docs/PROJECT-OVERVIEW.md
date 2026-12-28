---
document: "Project Overview and File Structure"
project: "An AI web-based student performance prediction system"
student: "Ibrahim Kabir Abdullahi"
matricNumber: "UG22CSC2099"
supervisor: "Dr Abubakar Ado Rogo"
reportDate: "12/10/2026"
---
**PROJECT OVERVIEW AND FILE STRUCTURE**

**FOR**

**AN AI WEB-BASED STUDENT PERFORMANCE PREDICTION SYSTEM**

**PREPARED BY: IBRAHIM KABIR ABDULLAHI (UG22CSC2099)**

**DEPARTMENT OF COMPUTER SCIENCE, FACULTY OF COMPUTING, NORTHWEST UNIVERSITY KANO**

**DECEMBER, 2026**

# TABLE OF CONTENTS

- PROJECT OVERVIEW: AI-based Student Performance Prediction System ......... 2
  - 1. Project Title ....................................................... 2
  - 2. Student Information ................................................. 2
  - 3. Project Description ................................................. 2
  - 4. Technical Specification ............................................. 2
  - 5. Key Features ........................................................ 3
  - 6. Academic Context .................................................... 3
  - 7. Timeline ............................................................ 4
  - 8. Stakeholders ........................................................ 4
  - 9. Impact Statement .................................................... 4
  - 10. Implemented API Endpoints .......................................... 4
  - 11. Implemented Frontend Pages ......................................... 4
  - 12. Database Schema (Prisma ORM) ....................................... 4
  - 13. Security Measures .................................................. 5

# PROJECT OVERVIEW: AI-based Student Performance Prediction System

## 1. Project Title
An AI web-based student performance prediction system

## 2. Student Information
- **Student Name**: Ibrahim Kabir Abdullahi
- **Matriculation Number**: UG22CSC2099
- **Department**: Computer Science
- **University**: Northwest University Kano
- **Supervisor**: Dr Abubakar Ado Rogo
- **Report Date**: 12/10/2026

## 3. Project Description
This project addresses the persistent challenge of manual, reactive student performance assessment at Northwest University Kano by designing and implementing a web-based AI system for predicting academic performance. The system leverages machine learning models—including Random Forest, Extra Tree Classifier, and Logistic Regression—to analyze multiple data sources such as assignment scores, test results, quiz grades, attendance records, and learning management system engagement metrics.

The study systematically evaluated fifteen research gaps identified in the literature: limited contextual adaptation, data accessibility challenges, insufficient ethical considerations, limited long-term prediction, and under-explored feature selection approaches. The proposed system directly addresses several of these gaps by providing a modern web implementation (TypeScript, Node.js, Next.js, Prisma ORM) that can be adapted to the local context while leveraging proven machine learning methodologies from the reviewed literature.

## 4. Technical Specification
- **Tech Stack**: TypeScript, Node.js, Next.js 16, Prisma ORM, PostgreSQL, bcrypt, NextAuth
- **Frontend**: Next.js 16 with React 19, providing responsive dashboards for performance visualization, risk displays, and study plan recommendations. Uses Tailwind CSS for styling and Chart.js for data visualization.
- **Backend**: Node.js with Express (managed via Prisma ORM) providing REST API endpoints for data management, model training, and prediction services.
  - API Routes implemented:
    - `GET/POST /api/auth/[...nextauth]` - Authentication (register, login, logout)
    - `POST /api/auth/register` - User registration with bcrypt password hashing
    - `GET/POST /api/performance/data` - Performance data input and retrieval
    - `GET/POST /api/predictions/train` - Model training (Random Forest, Extra Tree Classifier, Logistic Regression)
    - `GET /api/predictions/train?action=list` - List trained models
- **Database**: PostgreSQL managed via Prisma ORM with schema including:
  - `users` table - authentication and role information
  - `students` table - academic records extending user info
  - `performance_data` table - continuous assessment records
  - `prediction_results` table - prediction outcomes per student
  - `model_metadata` table - model training metadata
- **Machine Learning**: Three model types supported via Python integration:
  - Random Forest - 95% accuracy
  - Extra Tree Classifier - 99% accuracy  
  - Logistic Regression - 90% accuracy
- **Deployment**: Vercel platform with continuous integration and continuous deployment (CI/CD)

## 5. Key Features
- Real-time risk classification (At Risk, Warning, Good Standing)
- Personalized study plan recommendations based on predicted knowledge gaps
- Interactive dashboards for instructors and advisors (Student, Instructor dashboards)
- Automated alert systems for at-risk students
- Export functionality for prediction reports in JSON format
- Role-based access control for students, instructors, advisors, and administrators

## 6. Academic Context
The project is conducted within the CSC4600 project template framework for Bachelor's degree in Computer Science at Northwest University Kano. It contributes to the growing body of work on educational data mining and machine learning for student performance prediction, particularly in the underrepresented Nigerian higher education context.

## 7. Timeline
- **Planning Phase**: Weeks 1-2
- **Development Phase**: Weeks 3-8
- **Testing Phase**: Weeks 8-9
- **Deployment Phase**: Weeks 8-10
- **Post-Launch**: Weeks 10-12

## 8. Stakeholders
- **Primary**: Northwest University Kano administration, faculty, and students
- **Secondary**: Other Nigerian higher education institutions, educational researchers, policymakers

## 9. Impact Statement
This project contributes to improving student outcomes at Northwest University Kano by enabling timely academic interventions, reducing failure rates, and providing data-driven support strategies. The system's framework can be adapted by other institutions facing similar challenges in the Nigerian higher education context and beyond.

## 10. Implemented API Endpoints
- `GET/POST /api/auth/[...nextauth]` - Authentication (NextAuth.js)
- `POST /api/auth/register` - User registration (bcrypt hashing)
- `GET/POST /api/performance/data` - Performance data management
- `GET/POST /api/predictions/train` - Model training (3 model types)
- `GET /api/predictions/train?action=list` - List trained models

## 11. Implemented Frontend Pages
- `/dashboard` - Model training status overview
- `/student` - Student performance dashboard
- `/instructor` - Instructor model training overview

## 12. Database Schema (Prisma ORM)
- Users model with role-based access
- Students model extending user information
- PerformanceData model for assessment records
- PredictionResult model for prediction outcomes
- ModelMetadata model for training metadata

## 13. Security Measures
- bcrypt password hashing (12 salt rounds)
- NextAuth JWT strategy for session management
- Role-based access control (STUDENT < INSTRUCTOR < ADVISOR < ADMIN)
- HTTPS encryption for all data transmission
- Input validation on all API endpoints

---

*Document Version: 1.0*
*Last Updated: 12/10/2026*
*Northwest University Kano*
*Department of Computer Science, Faculty of Computing*