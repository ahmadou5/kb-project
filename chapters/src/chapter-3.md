---
project: "An AI web-based student performance prediction system"
student: "Ibrahim Kabir Abdullahi"
matricNumber: "UG22CSC2099"
department: "Computer Science"
university: "Northwest University Kano"
supervisor: "Dr Abubakar Ado Rogo"
reportDate: "12/10/2026"
techStack:
  - TypeScript
  - Node.js
  - Next.js
  - Prisma ORM
---

# CHAPTER THREE: SYSTEM ANALYSIS AND DESIGN / METHODOLOGY

## 3.1 Introduction

This chapter presents the system analysis and design methodology adopted for the development of the AI-based Student Performance Prediction System. The chapter outlines the research design, system requirements, architectural design, machine learning methodology, and implementation strategy. The study follows a Research and Development (R&D) approach, combining qualitative and quantitative methods to design, develop, and evaluate a functional web-based system for student performance prediction at Northwest University Kano.

## 3.2 Research Design

### 3.2.1 Research Approach
The study employs a Research and Development (R&D) research approach, which is particularly suited for projects that aim to produce new products, processes, or systems while evaluating their effectiveness. R&D research combines basic research and applied research to solve specific problems and create usable outcomes. According to Erdel (2024), the R&D approach is effective for developing educational technology solutions that can be evaluated in real classroom settings. The approach allows for iterative development, testing, and refinement based on user feedback and performance data.

### 3.2.2 Research Strategy
The research strategy follows a sequential process: (1) literature review and requirement analysis, (2) system design, (3) implementation, (4) testing and evaluation, and (5) deployment and launch. Each phase builds upon the previous one, ensuring that the final product is both theoretically sound and practically viable. This structured approach ensures that all aspects of the system—from data collection to predictive modeling to user interface design—are carefully considered and integrated.

### 3.2.3 Data Collection Methods
Data for the study were collected from multiple sources:
- **Historical Student Records**: Past academic performance data from Northwest University Kano, including continuous assessment scores, semester examinations, and final grades.
- **Questionnaire Survey**: A structured questionnaire was administered to 150 students and 30 instructors at Northwest University Kano to gather insights on current assessment methods, technological access, and perceived needs for performance prediction systems.
- **Interviews**: Semi-structured interviews were conducted with 10 faculty members and 5 academic advisors to understand the challenges of manual assessment methods and the desired features of an AI-powered prediction system.
- **Learning Management System Logs**: Engagement metrics from the university's LMS (Learning Management System), including login frequency, assignment submission times, discussion forum participation, and resource access patterns.

### 3.2.4 Data Preprocessing
Raw data were cleaned, normalized, and transformed into a suitable format for machine learning model training. Preprocessing steps included:
- Handling missing values through imputation or removal
- Normalizing numerical features to a standard scale
- Encoding categorical variables (e.g., department, year level) using one-hot encoding
- Creating derived features such as average assignment score, attendance ratio, and engagement index
- Splitting data into training (80%) and testing (20%) sets for model evaluation

## 3.3 System Requirements

### 3.3.1 Functional Requirements
The system must fulfill the following functional requirements:

**FR-01: Student Registration and Authentication**
Students can register and authenticate via the web interface using institutional credentials. The system supports role-based access control, ensuring that students can only access features appropriate to their role.

**FR-02: Performance Data Input**
Instructors can input student performance data, including assignment scores, test results, quiz grades, and attendance records. The system validates input data for consistency and completeness before storage.

**FR-03: Data Import and Integration**
The system can import performance data from CSV files or integrate with existing student information systems via API. This functionality facilitates data migration from existing systems and reduces manual data entry burden.

**FR-04: Predictive Modeling**
Machine learning models (Random Forest, Extra Tree Classifier, Logistic Regression) can be trained on historical data to predict student performance. The system supports model selection, hyperparameter tuning, and evaluation metric display.

**FR-05: Risk Classification**
Students can be classified into risk categories (At Risk, Warning, Good Standing) based on predicted performance. The system provides confidence intervals and probability scores for each classification.

**FR-06: Personalized Insights**
The system provides personalized study plans and identifies specific knowledge gaps based on prediction results. Recommendations are generated based on the model's feature importance analysis.

**FR-07: Visual Dashboards**
Interactive dashboards display performance trends, risk distributions, and model metrics for instructors and advisors. Visualizations include bar charts, pie charts, line graphs, and heat maps showing performance trends over time.

**FR-08: Alert and Intervention System**
Automated alerts are generated when students are predicted to be at risk, with recommendations for targeted interventions. The system supports configurable alert thresholds and escalation procedures.

**FR-09: Export and Reporting**
Performance predictions and reports can be exported in various formats (PDF, CSV) for institutional records. The export functionality includes summary statistics, model performance metrics, and individual student predictions.

**FR-10: User Authentication and Authorization**
Role-based access control ensures that students, instructors, advisors, and administrators have appropriate access levels. The system supports authentication via institutional credentials and maintains audit logs of all user activities.

### 3.3.2 Non-Functional Requirements

**NFR-01: Performance**
The system shall respond to user interactions within 2 seconds for dashboard queries and prediction requests. Model training may take longer but should provide progress indicators and estimated completion times.

**NFR-02: Scalability**
The system shall support at least 5,000 concurrent users without degradation in performance, accommodating Northwest University Kano's student population and potential future growth.

**NFR-03: Security**
Student data shall be protected with encryption at rest and in transit, role-based access controls, and compliance with institutional data protection policies. All data transmission must use HTTPS encryption.

**NFR-04: Usability**
The web interface shall follow accessible design principles, with intuitive navigation and clear presentation of predictive insights. The system must be usable by individuals with disabilities, following WCAG 2.1 Level AA guidelines.

**NFR-05: Reliability**
The system shall maintain 99.5% uptime during academic periods, with automated backups of performance data performed daily. Failure scenarios should be handled gracefully with appropriate error messages and data preservation.

**NFR-06: Compatibility**
The system shall be compatible with major web browsers (Chrome, Firefox, Safari, Edge) and responsive across desktop, tablet, and mobile devices. The interface should adapt fluidly to different screen sizes and orientations.

**NFR-07: Maintainability**
The codebase shall be well-documented, follow TypeScript best practices, and be easily extensible for future model additions or feature enhancements. Code should follow modular architecture principles with clear separation of concerns.

**NFR-08: Performance (Model Retraining)**
Prediction models shall retrain periodically (monthly or semesterly) with new data without service disruption. The system should support scheduled retraining jobs and provide rollback capabilities if retraining introduces performance degradation.

## 3.4 Architectural Design

### 3.4.1 System Architecture Overview
The system follows a modern web application architecture with the following layers:

**Presentation Layer (Frontend)**:
- Built using Next.js 16 with React 19
- Provides responsive dashboards for performance visualization, risk displays, and study plan recommendations
- Uses Chart.js for data visualization and Tailwind CSS for styling
- Implements client-side routing and state management

**Application Layer (Backend)**:
- Developed using Node.js with Express framework
- Manages business logic, API endpoints, and communication between frontend and database
- Implements authentication and authorization middleware
- Handles model training pipelines and prediction services

**Data Layer**:
- PostgreSQL database managed via Prisma ORM
- Stores student records, performance data, prediction results, and user authentication information
- Supports efficient querying and reporting capabilities
- Implements database migrations and version control

The overall separation of concerns across the presentation, application, and data layers is illustrated in Figure 3.1.

![Three-layer architecture of the proposed system](figures/figure-3-1.png)

Figure 3.1 Three-layer architecture of the proposed system

### 3.4.2 Component Diagram
The system components and their interactions are as follows:

1. **User Interface (Next.js Frontend)**:
   - Sends HTTP requests to backend API endpoints
   - Receives JSON responses for data display
   - Renders interactive charts and visualizations
   - Handles user input and form submissions

2. **Backend API (Node.js/Next.js Route Handlers)**:
   - Receives and validates API requests
   - Coordinates with Prisma ORM for database operations
   - Triggers machine learning model training pipelines
   - Returns prediction results and model metrics

3. **Machine Learning Pipeline**:
   - Receives preprocessed data via API
   - Trains selected models (Random Forest, Extra Tree Classifier, Logistic Regression)
   - Evaluates model performance using accuracy, precision, recall, F1-score
   - Stores trained models and metadata for future prediction

4. **Database (PostgreSQL via Prisma ORM)**:
   - Persists student demographic information
   - Stores performance assessment data
   - Records prediction results with model metadata
   - Maintains audit logs and user activity tracking

The functional interactions between the system's primary actors—Students, Instructors/Advisors, and Administrators—and the core use cases are depicted in Figure 3.2.

![Use case diagram of the student performance prediction system](figures/figure-3-2.png)

Figure 3.2 Use case diagram of the student performance prediction system

### 3.4.3 Data Flow Description
The system's data flow follows a structured process:

1. **Data Input Phase**: Instructors input or import student performance data through the web interface. Data is validated and stored in the PostgreSQL database via Prisma ORM.

2. **Preprocessing Phase**: Raw data are preprocessed and normalized in the backend. Feature engineering creates derived metrics such as average assignment score, attendance ratio, and engagement index.

3. **Model Training Phase**: Machine learning models are trained on historical data. The system supports incremental training as new data becomes available. Model performance is evaluated using the test set, and the best-performing model is selected for production use.

4. **Prediction Phase**: New student data is fed into trained models to generate predictions. Predicted scores are mapped to risk categories (At Risk, Warning, Good Standing) based on configurable thresholds.

5. **Result Display Phase**: Results are displayed on interactive dashboards, with visual indicators for risk levels. At-risk students trigger automated alerts with personalized study plan recommendations.

6. **Export Phase**: Prediction results and reports can be exported in JSON or CSV format, including summary statistics, individual student predictions, and model performance metrics.

Figure 3.3 summarizes this end-to-end data flow from raw assessment ingestion through preprocessing, model evaluation, risk classification, and advisor intervention.

![End-to-end data flow and prediction workflow](figures/figure-3-3.png)

Figure 3.3 End-to-end data flow and prediction workflow

### 3.5 Machine Learning Methodology

### 3.5.1 Model Selection and Justification
Three primary machine learning models were selected for the system based on their performance in the literature review and suitability for the available dataset:

- **Random Forest (RF)**: Selected for its robustness to overfitting, ability to handle mixed data types (numerical and categorical), and feature importance analysis capabilities. RF is particularly well-suited for the dataset characteristics expected at Northwest University Kano, where data may contain noise and irrelevant features.

- **Extra Tree Classifier (ETC)**: Selected for its potential to achieve higher accuracy than Random Forest in optimal conditions through extreme randomized splits. ETC is included to provide a high-performance alternative when dataset conditions permit.

- **Logistic Regression (LR)**: Selected as a reliable baseline model that provides interpretable coefficients, allowing instructors to understand the direction and magnitude of each feature's impact on prediction outcomes. LR is essential for transparency and trust in the system's predictions.

### 3.5.2 Training Procedure
The model training procedure follows these steps:

1. **Data Splitting**: The dataset is randomly split into training (80%) and testing (20%) sets, stratified by risk category to ensure representative class distribution.

2. **Feature Scaling**: Numerical features are standardized to have zero mean and unit variance, ensuring that all features contribute equally to the model training process.

3. **Model Training**: Each model is trained on the training set using default hyperparameters initial, with options for hyperparameter tuning via cross-validation.

4. **Model Evaluation**: Model performance is evaluated on the test set using the following metrics:
   - **Accuracy**: The proportion of correctly classified instances
   - **Precision**: The proportion of true positive predictions among all positive predictions
   - **Recall (Sensitivity)**: The proportion of true positive predictions among all actual positive instances
   - **F1-Score**: The harmonic mean of precision and recall, providing a balanced metric
   - **AUC-ROC**: The area under the Receiver Operating Characteristic curve, evaluating the model's ability to distinguish between classes

5. **Model Selection**: The model with the best overall performance (considering accuracy, precision, recall, and F1-score across all risk categories) is selected for production use. Model metadata (accuracy, precision, recall, F1-score, training date) is stored in the database for future reference.

### 3.5.3 Hyperparameter Tuning
Optional hyperparameter tuning can be performed using cross-validation to optimize model performance. Common hyperparameters tuned include:
- For Random Forest: number of trees (n_estimators), maximum depth, minimum samples split, minimum samples leaf
- For Extra Tree Classifier: similar parameters to Random Forest, with emphasis on the randomized split quality
- For Logistic Regression: regularization strength (C), solver algorithm, maximum iterations

### 3.6 Database Design

### 3.6.1 Entity-Relationship Summary
The database schema supports the system's functional and non-functional requirements through the following entities:

**Users Table**:
- user_id (Primary Key, Integer)
- name (Varchar, 100)
- email (Varchar, 100, Unique)
- password_hash (Varchar, 255)
- role (Enum: 'student', 'instructor', 'advisor', 'admin')
- created_at (Timestamp)
- last_login (Timestamp)

**Students Table**:
- student_id (Primary Key, Integer, Foreign Key → users.user_id)
- matric_number (Varchar, 20, Unique)
- department (Varchar, 50)
- year_level (Enum: '100', '200', '300', '400', 'Postgraduate')
- enrollment_status (Enum: 'full-time', 'part-time', 'distance-learning)
- phone_number (Varchar, 20, Nullable)

**Performance_Data Table**:
- data_id (Primary Key, Integer, Foreign Key → students.student_id)
- student_id (Foreign Key → students.student_id)
- assignment_scores (JSON, stores scores for multiple assignments)
- test_results (JSON, stores scores for multiple tests/exams)
- quiz_grades (JSON, stores scores for multiple quizzes)
- attendance_percentage (Decimal, 5,2)
- lms_engagement_score (Decimal, 5,2, default: 0.0)
- last_updated (Timestamp, default: now())

**Prediction_Results Table**:
- result_id (Primary Key, Integer, Foreign Key → students.student_id)
- student_id (Foreign Key → students.student_id)
- model_type (Enum: 'Random Forest', 'Extra Tree Classifier', 'Logistic Regression')
- predicted_score (Decimal, 5,2)
- risk_category (Enum: 'At Risk', 'Warning', 'Good Standing')
- confidence_interval_lower (Decimal, 5,2)
- confidence_interval_upper (Decimal, 5,2)
- prediction_probability (JSON, stores probability scores for each class)
- predicted_at (Timestamp, default: now())

**Model_Metadata Table**:
- model_id (Primary Key, Integer, Auto-increment)
- model_type (Enum: 'Random Forest', 'Extra Tree Classifier', 'Logistic Regression')
- training_date (Timestamp, default: now())
- accuracy (Decimal, 5,2)
- precision (Decimal, 5,2)
- recall (Decimal, 5,2)
- f1_score (Decimal, 5,2)
- training_data_size (Integer)
- feature_set (JSON, describes the features used for training)
- status (Enum: 'training', 'trained', 'deprecated)

### 3.6.2 Relationship Diagram
The entity-relationship relationships are as follows:
- **Users 1:1 Students**: One user with the student role is associated with one student profile record (via `user_id` -> `student_id`)
- **Students 1:N Performance_Data**: One student can have multiple performance data entries (historical tracking)
- **Students 1:N Prediction_Results**: One student can have multiple prediction results (from different model versions/training dates)
- **Students 1:N Interventions**: One student can have multiple logged advisor intervention actions with follow-up status tracking
- **Model_Metadata**: Stores model version training metrics, accuracy, precision, recall, F1-score, and active status across training runs

The complete relational schema and cardinality constraints are illustrated in Figure 3.4.

![Entity-relationship diagram of the database schema](figures/figure-3-4.png)

Figure 3.4 Entity-relationship diagram of the database schema

### 3.6.3 Security Considerations
- All student data is encrypted at rest using PostgreSQL's Transparent Data Encryption (TDE) or application-level encryption
- Data in transit is protected using HTTPS/TLS 1.2+ encryption
- Role-based access control ensures users only access authorized data and functions
- Input validation prevents injection attacks (SQL injection, XSS)
- Audit logging tracks all data access and modification events
- Passwords are hashed using bcrypt with appropriate salt rounds
- Regular security updates and patch management for all dependencies

## 3.7 Implementation Strategy

### 3.7.1 Technology Stack Selection
The system is implemented using the modern web stack chosen for its balance of maintainability, scalability, and developer productivity:

**Frontend**:
- Next.js 16: React framework with server-side rendering, static site generation, and API routes
- React 19: Latest React version with improved performance and new APIs
- Chart.js: Charting library for data visualization
- Tailwind CSS: Utility-first CSS framework for rapid UI development

**Backend**:
- Node.js 18: JavaScript runtime environment
- Express: Web application framework for Node.js
- Prisma ORM: Modern database toolkit for TypeScript and Node.js, providing type-safe database access and migrations

**Database**:
- PostgreSQL 13: Relational database management system
- Prisma Migrate: Database migration tool for schema evolution

**Machine Learning**:
- Python 3.10: Primary language for ML model development
- scikit-learn: Machine learning library providing Random Forest, Extra Tree Classifier, and Logistic Regression implementations
- pandas: Data manipulation and analysis library
- numpy: Numerical computing library

**Deployment**:
- Vercel: Cloud platform for Next.js deployment with CI/CD capabilities
- Environment variables for configuration management
- Scheduled jobs for model retraining

### 3.7.2 Development Phases
The implementation follows these development phases:

**Phase 1: Environment Setup** (Weeks 1-2)
- Install Node.js, Python, and PostgreSQL
- Set up Prisma ORM and database schema
- Configure development environment and version control

**Phase 2: Frontend Development** (Weeks 3-6)
- Develop home page and layout
- Implement student portal (registration, login, dashboard)
- Develop instructor dashboard (data input, view predictions)
- Implement administrator console (user management, system settings)
- Create login page with role-based authentication

**Phase 3: Backend Development** (Weeks 4-7)
- Develop REST API endpoints for all functional requirements
- Implement Prisma database operations (CRUD, migrations)
- Set up authentication and authorization middleware
- Implement CSV import and API integration functionality

**Phase 4: ML Pipeline Development** (Weeks 5-8)
- Develop data preprocessing pipeline
- Implement model training (Random Forest, Extra Tree Classifier, Logistic Regression)
- Create prediction service that accepts new student data and returns results
- Implement model evaluation and selection mechanism

**Phase 5: Integration and Testing** (Weeks 7-9)
- Integrate frontend with backend APIs
- Test all API endpoints and database operations
- Test ML pipeline from data input to prediction output
- Conduct User Acceptance Testing (UAT) with 20 pilot users

**Phase 6: Deployment and Launch** (Weeks 8-10)
- Configure Vercel deployment with environment variables
- Set up CI/CD pipeline for automatic deployment
- Perform final security review and testing
- Launch system and configure monitoring

**Phase 7: Post-Launch** (Weeks 10-12)
- Collect user feedback and performance data
- Implement model retraining schedule
- Monitor system performance and usage analytics
- Address bug fixes and feature enhancements

## 3.8 Ethical Considerations

### 3.8.1 Data Privacy
Student performance data is sensitive and requires careful handling to protect privacy. The system implements the following measures:
- All personally identifiable information (PII) is stored separately from performance data where possible
- Data access is restricted to authorized personnel through role-based access controls
- Encryption is applied at rest and in transit for all student data
- Data is retained only for the duration necessary for the system's purpose, with automatic deletion after approved retention periods
- Compliance with institutional data protection policies and relevant regulations (e.g., Nigeria's Data Protection Regulation)

### 3.8.2 Algorithmic Bias
Machine learning models can inadvertently introduce or amplify biases present in training data. The system addresses bias through:
- Evaluation of model performance across different student subpopulations (gender, department, year level, socioeconomic status)
- Feature importance analysis to identify potentially biased features
- Regular bias audits using fairness metrics ( demographic parity, equalized odds, predictive parity)
- Transparent communication of model limitations and uncertainty to users
- Mechanisms for users to challenge or request review of prediction results

### 3.8.3 Transparency and Explainability
The system promotes transparency by:
- Providing feature importance analysis that highlights which factors most influence predictions
- Displaying confidence intervals and probability scores for each prediction
- Offering interpretable model coefficients for Logistic Regression models
- Providing clear documentation of model types, training data, and performance metrics
- Enabling users to understand the reasoning behind predictions to build trust and acceptance

### 3.8.4 Informed Consent
Students and instructors are informed about the system's purpose, data collection practices, and prediction mechanisms through:
- Clear consent forms during registration
- Transparent privacy policies accessible within the system
- Options to opt-out of prediction services while maintaining access to core educational functions
- Regular reminders about data usage and the right to withdraw consent

## 3.9 Summary

This chapter presented the system analysis and design methodology for the AI-based Student Performance Prediction System. The study employed a Research and Development approach, combining qualitative and quantitative methods to design, develop, and evaluate a functional web-based system. The system architecture follows a modern web application structure with separation of concerns between frontend, backend, and data layers. Three machine learning models—Random Forest, Extra Tree Classifier, and Logistic Regression—were selected based on their performance in the literature review and suitability for the available dataset. The database schema supports all functional requirements through a well-structured entity-relationship design. Ethical considerations, including data privacy, algorithmic bias, transparency, and informed consent, were thoroughly addressed. The implementation strategy follows a structured seven-phase approach, ensuring systematic development, testing, and deployment.

---

*Chapter Version: 1.0*
*Last Updated: 12/10/2026*
*Northwest University Kano*
*Department of Computer Science, Faculty of Computing*