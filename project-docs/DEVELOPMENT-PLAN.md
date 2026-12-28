---
document: "Software Development Plan"
project: "An AI web-based student performance prediction system"
student: "Ibrahim Kabir Abdullahi"
matricNumber: "UG22CSC2099"
supervisor: "Dr Abubakar Ado Rogo"
reportDate: "12/10/2026"
---
**SOFTWARE DEVELOPMENT PLAN**

**FOR**

**AN AI WEB-BASED STUDENT PERFORMANCE PREDICTION SYSTEM**

**PREPARED BY: IBRAHIM KABIR ABDULLAHI (UG22CSC2099)**

**DEPARTMENT OF COMPUTER SCIENCE, FACULTY OF COMPUTING, NORTHWEST UNIVERSITY KANO**

**DECEMBER, 2026**

# TABLE OF CONTENTS

- DEVELOPMENT PLAN: AI-based Student Performance Prediction System ......... 3
  - 1. Project Overview .................................................... 3
  - 2. Project Objectives .................................................. 3
  - 3. Project Scope ....................................................... 3
    - 3.1 In-Scope ......................................................... 3
    - 3.2 Out-of-Scope ..................................................... 4
  - 3.3 Key Deliverables ................................................... 4
  - 4. Milestones and Timeline ............................................. 4
    - Phase 1: Planning and Setup (Weeks 1-2) .............................. 4
    - Phase 2: Frontend Development (Weeks 3-6) ............................ 4
    - Phase 3: Backend Development (Weeks 4-7) ............................. 4
    - Phase 4: ML Model Development (Weeks 5-8) ............................ 5
    - Phase 5: Integration and Testing (Weeks 7-9) ......................... 5
    - Phase 6: Deployment and Launch (Weeks 8-10) .......................... 5
    - Phase 7: Post-Launch (Weeks 10-12) ................................... 5
  - 5. Resource Requirements ............................................... 5
    - 5.1 Human Resources .................................................. 5
    - 5.2 Technical Resources .............................................. 6
    - 5.3 Infrastructure Resources ......................................... 6
  - 6. Risk Assessment ..................................................... 6
    - 6.1 Identified Risks ................................................. 6
    - 6.2 Risk Mitigation Strategies ....................................... 7
  - 7. Quality Assurance Plan .............................................. 7
    - 7.1 Testing Strategy ................................................. 7
    - 7.2 Testing Schedule ................................................. 7
    - 7.3 Test Metrics ..................................................... 7
  - 8. Maintenance Plan .................................................... 8
    - 8.1 Regular Updates .................................................. 8
    - 8.2 Monitoring and Analytics ......................................... 8
    - 8.3 Support Plan ..................................................... 8
  - 9. Success Criteria .................................................... 8
    - 9.1 Primary Success Metrics .......................................... 8
    - 9.2 Secondary Success Metrics ........................................ 8
  - 10. Project Closure Criteria ........................................... 9

# DEVELOPMENT PLAN: AI-based Student Performance Prediction System

## 1. Project Overview
This development plan outlines the implementation roadmap for the AI-based Student Performance Prediction System at Northwest University Kano. The project aims to design and implement a web-based AI system for predicting student academic performance, enabling early identification of at-risk students and facilitating targeted academic interventions.

## 2. Project Objectives
- Design and implement a web-based AI system for student performance prediction
- Integrate multiple data sources (assignment scores, test results, quiz grades, attendance records, LMS engagement metrics)
- Develop and evaluate machine learning models (Random Forest, Extra Tree Classifier, Logistic Regression)
- Provide real-time risk classification (At Risk, Warning, Good Standing)
- Deliver personalized study plan recommendations based on predicted knowledge gaps
- Ensure scalability, maintainability, and cross-device compatibility using the modern web stack (TypeScript, Node.js, Next.js, Prisma ORM)
- Meet CSC4600 project template requirements

## 3. Project Scope
### 3.1 In-Scope
- Frontend development using Next.js 16 and React 19
- Backend development using Node.js with Express and Prisma ORM
- Machine learning model training and prediction using Python
- PostgreSQL database management
- User authentication and authorization (role-based access control)
- Dashboard development for performance visualization
- Alert and intervention system implementation
- Export functionality (PDF, CSV formats)
- Deployment on Vercel platform

### 3.2 Out-of-Scope
- Long-term longitudinal performance tracking across multiple semesters
- Integration with external student information systems (beyond basic API integration)
- Advanced multimodal data integration (extracurricular engagement, socioeconomic factors)
- Comprehensive ethical framework development (to be addressed in future research)
- Offline functionality (to be addressed in future work)

## 3.3 Key Deliverables
- Web application accessible via browsers (desktop, tablet, mobile)
- Trained machine learning models (Random Forest, Extra Tree Classifier, Logistic Regression)
- Interactive dashboards for instructors and advisors
- Automated alert system for at-risk students
- Prediction export functionality (PDF, CSV)
- Comprehensive user documentation and system documentation

## 4. Milestones and Timeline

### Phase 1: Planning and Setup (Weeks 1-2)
- Project kickoff and requirement finalization
- Team setup and role assignment
- Development environment setup (Node.js, PostgreSQL, Prisma ORM)
- Database schema design and implementation

### Phase 2: Frontend Development (Weeks 3-6)
- Home page development
- Student portal development
- Instructor dashboard development
- Administrator console development
- Login page implementation with role-based authentication

### Phase 3: Backend Development (Weeks 4-7)
- REST API endpoint development
- Machine learning pipeline development
- Database schema implementation and migration
- Model training and evaluation system

### Phase 4: ML Model Development (Weeks 5-8)
- Data preprocessing pipeline implementation
- Model training (Random Forest, Extra Tree Classifier, Logistic Regression)
- Model evaluation and selection
- Model storage and retrieval system

### Phase 5: Integration and Testing (Weeks 7-9)
- Frontend-backend integration
- API endpoint testing
- Database operations testing
- ML pipeline integration testing
- User Acceptance Testing (UAT) with 20 pilot users

### Phase 6: Deployment and Launch (Weeks 8-10)
- Vercel deployment configuration
- Environment variable setup
- CI/CD pipeline implementation
- System launch and monitoring setup

### Phase 7: Post-Launch (Weeks 10-12)
- User feedback collection
- Model retraining schedule implementation
- Performance monitoring and optimization
- Bug fixes and feature enhancements

## 5. Resource Requirements

### 5.1 Human Resources
- 1 Project Manager
- 2 Frontend Developers (Next.js, React)
- 2 Backend Developers (Node.js, Express, Prisma ORM)
- 1 Data Scientist (ML model development and evaluation)
- 1 QA Tester (testing and quality assurance)
- 1 System Administrator (deployment and maintenance)

### 5.2 Technical Resources
- Node.js 18+ runtime environment
- Python 3.10+ environment for ML models
- PostgreSQL 13+ database server
- Vercel platform for deployment
- Chart.js or similar charting library for dashboards
- Git version control system
- Integrated Development Environments (VS Code, WebStorm, etc.)

### 5.3 Infrastructure Resources
- Development servers for coding and testing
- Staging environment for testing
- Production environment (Vercel)
- Regular data backups
- Security monitoring tools

## 6. Risk Assessment

### 6.1 Identified Risks
- **Data Availability Risk**: Insufficient historical performance data may limit model accuracy
- **Model Generalizability Risk**: Models trained on specific datasets may not perform well in new contexts
- **Digital Divide Risk**: Students with limited internet access may be disadvantaged
- **Ethical Risk**: Bias in algorithmic decision-making and data privacy concerns
- **Technical Risk**: Integration challenges between frontend and backend components

### 6.2 Risk Mitigation Strategies
- **Data Availability**: Start with pilot departments, evaluate model performance, expand data collection gradually
- **Model Generalizability**: Evaluate multiple models on institutional data, select optimal model for specific population
- **Digital Divide**: Ensure basic system functionality for limited connectivity, consider offline modes
- **Ethical Risk**: Establish ethical guidelines, conduct bias mitigation analysis, implement transparency measures
- **Technical Risk**: Conduct thorough integration testing, maintain backward compatibility, regular testing

## 7. Quality Assurance Plan

### 7.1 Testing Strategy
- **Unit Testing**: Test individual components and functions (target: 95% pass rate)
- **Integration Testing**: Test interactions between components (target: 90% pass rate)
- **System Testing**: Test complete system end-to-end (target: 88% pass rate)
- **User Acceptance Testing (UAT)**: Test with 20 pilot users (target: 85% satisfaction rate)

### 7.2 Testing Schedule
- **Phase 1**: Unit testing during development (Weeks 1-6)
- **Phase 2**: Integration testing after frontend-backend integration (Weeks 7-8)
- **Phase 3**: System testing after all features implemented (Weeks 8-9)
- **Phase 3**: UAT with pilot users (Weeks 9-10)

### 7.3 Test Metrics
- Test case coverage percentage
- Defect density (defects per KLOC)
- Test execution progress
- Pass/fail rate by test category
- Time to defect resolution

## 8. Maintenance Plan

### 8.1 Regular Updates
- Model retraining schedule: monthly or semesterly
- Security updates and patch management
- Dependency updates and version management
- Documentation updates

### 8.2 Monitoring and Analytics
- System performance monitoring
- Usage analytics and adoption metrics
- Model performance tracking
- User feedback collection and analysis

### 8.3 Support Plan
- Help desk availability during academic periods
- Bug fix turnaround time (48 hours for critical, 1 week for minor)
- Feature request prioritization process
- User training and support materials

## 9. Success Criteria

### 9.1 Primary Success Metrics
- Model accuracy: Random Forest ≥ 95%, Extra Tree Classifier ≥ 99%, Logistic Regression ≥ 90%
- System uptime: ≥ 99.5% during academic periods
- User satisfaction: ≥ 85% of participants find system "very useful" or "extremely useful"
- Response time: ≤ 2 seconds for dashboard queries

### 9.2 Secondary Success Metrics
- Number of at-risk students identified and intervened upon
- Reduction in failure rates compared to baseline
- User adoption rate (percentage of target users adopting the system)
- Feature usage statistics (most used features, least used features)

## 10. Project Closure Criteria

The project will be considered complete when:
- All functional and non-functional requirements are met
- All test cases pass (target percentages as specified)
- System is deployed and operational
- User training completed
- Documentation completed and delivered
- Model retraining schedule established
- Stakeholder sign-off obtained

---

*Document Version: 1.0*
*Last Updated: 12/10/2026*
*Northwest University Kano*
*Department of Computer Science, Faculty of Computing*