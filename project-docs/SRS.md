---
document: "Software Requirements Specification"
project: "An AI web-based student performance prediction system"
student: "Ibrahim Kabir Abdullahi"
matricNumber: "UG22CSC2099"
supervisor: "Dr Abubakar Ado Rogo"
reportDate: "12/10/2026"
---
**SOFTWARE REQUIREMENTS SPECIFICATION (SRS)**

**FOR**

**AN AI WEB-BASED STUDENT PERFORMANCE PREDICTION SYSTEM**

**PREPARED BY: IBRAHIM KABIR ABDULLAHI (UG22CSC2099)**

**DEPARTMENT OF COMPUTER SCIENCE, FACULTY OF COMPUTING, NORTHWEST UNIVERSITY KANO**

**DECEMBER, 2026**

# TABLE OF CONTENTS

- SRS: Student Performance Prediction System - Software Requirements Specification .... 3
  - 1. Introduction ........................................................ 3
    - 1.1 Purpose .......................................................... 3
    - 1.2 Scope ............................................................ 3
    - 1.3 Definitions, Acronyms, and Abbreviations ......................... 3
    - 1.4 References ....................................................... 3
  - 2. Functional Requirements ............................................. 4
    - 2.1 FR-01: Student Registration and Authentication ................... 4
    - 2.2 FR-02: Performance Data Input .................................... 4
    - 2.3 FR-03: Data Import and Integration ............................... 4
    - 2.4 FR-04: Predictive Modeling ....................................... 4
    - 2.5 FR-05: Risk Classification ....................................... 4
    - 2.6 FR-06: Personalized Insights ..................................... 5
    - 2.7 FR-07: Visual Dashboards ......................................... 5
    - 2.8 FR-08: Alert and Intervention System ............................. 5
    - 2.9 FR-09: Export and Reporting ...................................... 5
    - 2.10 FR-10: User Authentication and Authorization .................... 5
  - 3. Non-Functional Requirements ......................................... 5
    - 3.1 NFR-01: Performance .............................................. 5
    - 3.2 NFR-02: Scalability .............................................. 6
    - 3.3 NFR-03: Security ................................................. 6
    - 3.4 NFR-04: Usability ................................................ 6
    - 3.5 NFR-05: Reliability .............................................. 6
    - 3.6 NFR-06: Compatibility ............................................ 6
    - 3.7 NFR-07: Maintainability .......................................... 7
    - 3.8 NFR-08: Performance (Model Retraining) ........................... 7
  - 4. Use Case Diagram Description ........................................ 7
  - 4. Interface Requirements .............................................. 7
    - 4.1 Hardware Requirements ............................................ 7
    - 4.2 Software Requirements ............................................ 7
    - 4.3 Communication Requirements ....................................... 8
  - 5. Database Design Overview ............................................ 8
    - 5.1 Entity-Relationship Summary ...................................... 8
  - 5.2 Data Flow Description .............................................. 8
  - 5.3 Security Considerations ............................................ 8
  - 6. Appendices .......................................................... 9
    - 6.1 Appendix A: Glossary of Terms .................................... 9
    - 6.2 Appendix B: Error Handling Guidelines ............................ 9
    - 6.3 Appendix C: Data Dictionary ...................................... 9

# SRS: Student Performance Prediction System - Software Requirements Specification

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) document defines the functional and non-functional requirements for the AI-based Student Performance Prediction System developed for Northwest University Kano. The system aims to predict student academic performance using machine learning models, enabling early identification of at-risk students and facilitating targeted academic interventions.

### 1.2 Scope
The system focuses on predicting undergraduate student academic performance at Northwest University Kano, Kano State, Nigeria. It incorporates continuous assessment scores, attendance records, and selected engagement metrics from learning management system interactions.

### 1.3 Definitions, Acronyms, and Abbreviations
- AI: Artificial Intelligence
- EDM: Educational Data Mining
- ML: Machine Learning
- RF: Random Forest
- ETC: Extra Tree Classifier
- LR: Logistic Regression
- SVM: Support Vector Machine
- AUC: Area Under the Curve
- UAT: User Acceptance Testing

### 1.4 References
- Alalawi, Athauda, & Chiong (2024). SPPA Framework for LAI.
- Abuzinadah et al. (2023). CNN Features for MOODLE Data.
- Safiyanu Ahmed (2024). Nigerian College Dropout Prediction.
- Erdel (2024). Small Dataset Performance Models.

## 2. Functional Requirements

### 2.1 FR-01: Student Registration and Authentication
- **Description**: Students can register and authenticate via the web interface using institutional credentials.
- **Priority**: High
- **Test Case**: Verify student can login with valid credentials and is denied access with invalid credentials.

### 2.2 FR-02: Performance Data Input
- **Description**: Instructors can input student performance data including assignment scores, test results, quiz grades, and attendance records.
- **Priority**: High
- **Test Case**: Verify instructor can input scores for a specific student and the data is stored correctly.

### 2.3 FR-03: Data Import and Integration
- **Description**: System can import performance data from CSV files or integrate with existing student information systems via API.
- **Priority**: Medium
- **Test Case**: Verify CSV import functionality with sample data file.

### 2.4 FR-04: Predictive Modeling
- **Description**: Machine learning models (Random Forest, Extra Tree Classifier, Logistic Regression) can be trained on historical data to predict student performance.
- **Priority**: High
- **Test Case**: Verify model training completes successfully and predictions are generated for new student data.

### 2.5 FR-05: Risk Classification
- **Description**: Students can be classified into risk categories (At Risk, Warning, Good Standing) based on predicted performance.
- **Priority**: High
- **Test Case**: Verify students are correctly classified into risk categories with associated confidence intervals.

### 2.6 FR-06: Personalized Insights
- **Description**: System provides personalized study plans and identifies specific knowledge gaps based on prediction results.
- **Priority**: Medium
- **Test Case**: Verify system generates personalized study recommendations for at-risk students.

### 2.7 FR-07: Visual Dashboards
- **Description**: Interactive dashboards displaying performance trends, risk distributions, and model metrics for instructors and advisors.
- **Priority**: High
- **Test Case**: Verify dashboards load correctly and display accurate data visualizations.

### 2.8 FR-08: Alert and Intervention System
- **Description**: Automated alerts when students are predicted to be at risk, with recommendations for targeted interventions.
- **Priority**: High
- **Test Case**: Verify system generates alerts for at-risk students and recommendations are displayed.

### 2.9 FR-09: Export and Reporting
- **Description**: Performance predictions and reports can be exported in various formats (PDF, CSV) for institutional records.
- **Priority**: Medium
- **Test Case**: Verify export functionality produces correct PDF and CSV files.

### 2.10 FR-10: User Authentication and Authorization
- **Description**: Role-based access control for students, instructors, advisors, and administrators.
- **Priority**: High
- **Test Case**: Verify students cannot access instructor dashboard and administrators can manage user accounts.

## 3. Non-Functional Requirements

### 3.1 NFR-01: Performance
- **Description**: The system shall respond to user interactions within 2 seconds for dashboard queries and prediction requests.
- **Priority**: High
- **Measurement**: Response time measured in milliseconds from user action to result display.

### 3.2 NFR-02: Scalability
- **Description**: The system shall support at least 5,000 concurrent users without degradation in performance, accommodating Northwest University Kano's student population.
- **Priority**: High
- **Measurement**: Load testing results showing system performance under concurrent user load.

### 3.3 NFR-03: Security
- **Description**: Student data shall be protected with encryption at rest and in transit, role-based access controls, and compliance with institutional data protection policies.
- **Priority**: High
- **Measurement**: Security audit results, encryption verification, access control test results.

### 3.4 NFR-04: Usability
- **Description**: The web interface shall follow accessible design principles, with intuitive navigation and clear presentation of predictive insights.
- **Priority**: Medium
- **Measurement**: Usability testing results, user satisfaction scores, navigation flow analysis.

### 3.5 NFR-05: Reliability
- **Description**: The system shall maintain 99.5% uptime during academic periods, with automated backups of performance data.
- **Priority**: High
- **Measurement**: Uptime monitoring results, backup verification tests.

### 3.6 NFR-06: Compatibility
- **Description**: The system shall be compatible with major web browsers (Chrome, Firefox, Safari, Edge) and responsive across desktop, tablet, and mobile devices.
- **Priority**: Medium
- **Measurement**: Browser compatibility test results, responsive design test results.

### 3.7 NFR-07: Maintainability
- **Description**: The codebase shall be well-documented, follow TypeScript best practices, and be easily extensible for future model additions or feature enhancements.
- **Priority**: Medium
- **Measurement**: Code review results, documentation completeness, feature addition test results.

### 3.8 NFR-08: Performance (Model Retraining)
- **Description**: Prediction models shall retrain periodically (monthly/semesterly) with new data without service disruption.
- **Priority**: Medium
- **Measurement**: Retraining schedule adherence, service availability during retraining periods.

## 4. Use Case Diagram Description

The system supports the following use cases:
- Student registration and authentication
- Performance data input and import
- Predictive modeling and prediction generation
- Risk classification and personalized insights
- Dashboard visualization and analytics
- Alert and intervention system activation
- Export and reporting of prediction results
- User authentication and authorization with role-based access control

## 4. Interface Requirements

### 4.1 Hardware Requirements
- Minimum: 4GB RAM, 2GHz processor, 10GB storage
- Recommended: 8GB RAM, 2.5GHz processor, 20GB storage, dedicated GPU for model training

### 4.2 Software Requirements
- Operating System: Windows 10/11, macOS 10.15+, or Linux (Ubuntu 20.04+)
- Runtime: Node.js 18+, Python 3.10+, PostgreSQL 13+
- Database: PostgreSQL with PostGIS extension (for spatial data if needed)
- Browser: Chrome 100+, Firefox 100+, Safari 14+, Edge 100+
- Prisma ORM with TypeScript 5.0+

### 4.3 Communication Requirements
- HTTPS encryption for all data transmission
- RESTful API endpoints for frontend-backend communication
- Scheduled jobs for model retraining and performance monitoring

## 5. Database Design Overview

### 5.1 Entity-Relationship Summary
- **Users**: user_id, name, email, password_hash, role, created_at
- **Students**: student_id, user_id, name, matric_number, department, year_level
- **Performance_Data**: data_id, student_id, assignment_scores, test_results, quiz_grades, attendance_percentage, created_at
- **Prediction_Results**: result_id, student_id, model_type, predicted_score, risk_category, confidence_interval, created_at
- **Model_Metadata**: model_id, model_type, training_date, accuracy, precision, recall, f1_score, created_at

## 5.2 Data Flow Description
1. Instructor inputs or imports student performance data
2. System preprocesses and normalizes the data
3. Machine learning models are trained on historical data (or use pre-trained models)
4. New student data is fed into trained models to generate predictions
5. Predicted scores are mapped to risk categories (At Risk, Warning, Good Standing)
6. Results displayed on dashboards, with alerts for at-risk students
7. All data persisted to PostgreSQL for historical tracking and model retraining

## 5.3 Security Considerations
- Encryption at rest and in transit for all student data
- Role-based access control ensuring users only access authorized data
- Input validation to prevent injection attacks
- Regular security updates and patch management
- Audit logging of all data access and modification events

## 6. Appendices

### 6.1 Appendix A: Glossary of Terms
- See Section 3.4 in the main project document for defined terms.

### 6.2 Appendix B: Error Handling Guidelines
- All API errors return appropriate HTTP status codes
- Error messages are user-friendly and do not expose sensitive information
- Failed operations are logged for debugging and analysis

### 6.3 Appendix C: Data Dictionary
- Detailed field definitions for all database tables
- Validation rules and constraints for each field
- Default values and permissible ranges

---

*Document Version: 1.0*
*Last Updated: 12/10/2026*
*Northwest University Kano*
*Department of Computer Science, Faculty of Computing*