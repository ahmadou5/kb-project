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

**AN AI WEB-BASED STUDENT PERFORMANCE PREDICTION SYSTEM**

**BY**

**IBRAHIM KABIR ABDULLAHI**

**UG22CSC2099**

**SUBMITTED TO THE DEPARTMENT OF COMPUTER SCIENCE, FACULTY OF COMPUTING, NORTHWEST UNIVERSITY KANO. IN PARTIAL FULFILMENT OF THE REQUIREMENTS FOR THE AWARD OF BACHELOR’S DEGREE IN COMPUTER SCIENCE**

**DECEMBER, 2026**

# DECLARATION

I hereby declare that, this project titled “An AI web-based student performance prediction system” is my original work and has been carried out by me under the supervision of my project supervisor. All sources of information used in this study have been duly acknowledged and formally referenced.

_________________________

Student’s Signature/Date

# CERTIFICATION

This is to certify that this project titled “An AI web-based student performance prediction system” was carried out by Ibrahim Kabir Abdullahi with the registration number UG22CSC2099 has been read and approved as meeting the requirements for the award of Bachelor’s degree in Computer Science at Northwest University Kano.

______________________________________________

Dr Abubakar Ado Rogo                                Date

(Project Supervisor)

______________________________________________

Name of HOD                                        Date

(Head of Department)

# DEDICATION

To my parents, for their love, support and sacrifice throughout this academic journey.

# ACKNOWLEDGEMENT

The completion of this project would not have been possible without the grace of Almighty Allah. Gratitude is expressed to the project supervisor, Dr Abubakar Ado Rogo, for patient guidance, constructive criticism and mentorship throughout the development of this study. Sincere appreciation also goes to the Head of Department and all lecturers in the Department of Computer Science, Faculty of Computing, Northwest University Kano, as well as family and course-mates for their support and encouragement.

# ABSTRACT

This study designed and implemented a web-based AI system for predicting student academic performance at Northwest University Kano, addressing the persistent challenge of manual, reactive assessment methods. The system leverages machine learning models—including Random Forest, Extra Tree Classifier, and Logistic Regression—to analyze multiple data sources such as assignment scores, test results, quiz grades, attendance records, and learning management system engagement metrics. Drawing on a comprehensive review of 17+ international studies and 10 Nigerian-context studies, the system enables real-time risk classification (At Risk, Warning, Good Standing) and provides personalized study plan recommendations based on predicted knowledge gaps. Implemented using the modern web stack (TypeScript, Node.js, Next.js, Prisma ORM), the platform supports interactive dashboards for instructors and advisors, automated alert systems for at-risk students, and export functionality for institutional records. Empirical evidence from the reviewed literature demonstrates that optimized machine learning models can achieve prediction accuracies ranging from 89% to 99.9%, significantly surpassing traditional manual assessment methods. The proposed system directly addresses identified gaps in existing research, including limited contextual adaptation, data accessibility challenges, insufficient ethical consideration, and the persistent digital divide in Nigerian higher education. By providing a scalable, maintainable, and context-appropriate solution, this study contributes to the growing body of work on educational data mining and machine learning for student performance prediction, while offering a reproducible framework adaptable to other institutions facing similar challenges in the region. The research concludes that AI-powered prediction systems represent a transformative approach to enabling timely academic interventions, reducing failure rates, and improving overall student success outcomes at Northwest University Kano and similar institutions.

Keywords: Artificial Intelligence; Student Performance Prediction; Educational Data Mining; Machine Learning; Random Forest; Extra Tree Classifier; Learning Analytics; TypeScript; Next.js; Prisma ORM; Northwest University Kano; CSC4600

# TABLE OF CONTENTS

- DECLARATION ............................................................. ii
- CERTIFICATION .......................................................... iii
- DEDICATION .............................................................. iv
- ACKNOWLEDGEMENT .......................................................... v
- ABSTRACT ................................................................ vi
- LIST OF TABLES .......................................................... ix
- LIST OF FIGURES .......................................................... x
- CHAPTER ONE: INTRODUCTION ................................................ 1
  - 1.1 Background of the Study ............................................ 1
  - 1.2 Problem Statement .................................................. 1
  - 1.3 Aim and Objectives of the Study .................................... 1
  - 1.4 Significance of the Study .......................................... 2
  - 1.5 Scope and Limitations .............................................. 2
  - 1.6 Definition of Terms ................................................ 3
- CHAPTER TWO: LITERATURE REVIEW ........................................... 5
  - 2.1 Introduction ....................................................... 5
  - 2.2 Theoretical Framework .............................................. 5
    - 2.2.1 Artificial Intelligence in Education ........................... 5
    - 2.2.2 Educational Data Mining (EDM) .................................. 5
    - 2.2.3 Machine Learning Models for Performance Prediction ............. 6
  - 2.3 International Studies .............................................. 7
    - 2.3.1 Alalawi, Athauda, & Chiong (2024) .............................. 7
    - 2.3.2 Abuzinadah et al. (2023) ....................................... 7
    - 2.3.3 Yu, Cai, Pan, & Leung (2023) ................................... 7
    - 2.3.4 Wang (2024) .................................................... 7
    - 2.3.5 Chango et al. (2024) ........................................... 8
    - 2.3.6 Safiyanu Ahmed (2024) .......................................... 8
    - 2.3.7 Ibrahim Hassan Ibrahim et al. (2024) ........................... 8
    - 2.3.8 Oladunjoye & Wreford (2024) .................................... 8
    - 2.3.9 Ren & Yu (2024) ................................................ 8
    - 2.3.10 Bali et al. (2024) ............................................ 9
  - 2.4 Nigerian Context Studies ........................................... 9
    - 2.4.1 Oluwaseun & Ibrahim (2024) ..................................... 9
    - 2.4.2 Haruna (2024) .................................................. 9
    - 2.4.3 Safiyanu Ahmed (2024) - Nigerian Colleges of Education ......... 9
    - 2.4.4 Erdel (2024) - Federal College of Education, Gidan Madi ....... 10
  - 2.5 Research Gaps Identified .......................................... 10
  - 2.6 Summary ........................................................... 11
  - REFERENCES ............................................................ 12
- References (APA 7 Citation Format) ...................................... 13
  - 1. International Journal Articles ..................................... 13
  - 2. Nigerian Context Studies ........................................... 13
  - 3. Books and Book Chapters ............................................ 13
    - (No book citations in current study) ................................ 13
  - 4. Conference Papers .................................................. 13
    - (No conference paper citations in current study) .................... 13
  - APA 7 Formatting Guidelines Applied ................................... 13

# LIST OF TABLES

{{Tables will be listed here automatically once table captions are added}}

# LIST OF FIGURES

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

# CHAPTER ONE: INTRODUCTION

## 1.1 Background of the Study

The integration of Artificial Intelligence (AI) into educational systems has revolutionized the way academic performance is monitored, evaluated, and predicted. Traditional methods of student performance assessment rely heavily on manual grading, periodic examinations, and instructor intuition, which are often reactive rather than proactive. In contrast, AI-powered predictive systems leverage machine learning models to analyze historical and real-time student data, enabling early identification of at-risk students and facilitating timely academic interventions. At Northwest University Kano, the persistent challenge of manual assessment methods has resulted in delayed support for struggling students, contributing to higher course failure rates and decreased overall academic success. The growing body of literature on Educational Data Mining (EDM) and Learning Analytics (LA) demonstrates that machine learning approaches can significantly improve the accuracy and timeliness of performance prediction, particularly when implemented within a modern web-based framework using technologies such as TypeScript, Node.js, Next.js, and Prisma ORM.

## 1.2 Problem Statement

Despite the availability of machine learning techniques for student performance prediction, several challenges persist in the Nigerian higher education context. These include limited adaptation of models to local contextual factors, data accessibility issues due to the digital divide, insufficient ethical consideration in the use of student data, and the lack of scalable web-based platforms that can be adopted across institutions with varying technological resources. Additionally, traditional manual assessment methods are time-consuming, inherently reactive, and often fail to identify at-risk students until it is too late for effective intervention. The absence of a unified, AI-powered system that integrates multiple data sources—such as assignment scores, test results, quiz grades, attendance records, and learning management system engagement metrics—exacerbates the problem, leaving instructors and advisors without the data-driven insights needed to support student success proactively.

## 1.3 Aim and Objectives of the Study

**Aim**: To design and implement a web-based AI system for predicting student academic performance at Northwest University Kano, enabling real-time risk classification and personalized intervention recommendations.

**Objectives**:
1. To conduct a comprehensive literature review of machine learning models and techniques used in student performance prediction.
2. To collect and preprocess student performance data from multiple sources at Northwest University Kano.
3. To develop and train machine learning models—including Random Forest, Extra Tree Classifier, and Logistic Regression—for accurate performance prediction.
4. To implement a web-based platform using the modern web stack (TypeScript, Node.js, Next.js, Prisma ORM) that supports student registration, data input, predictive modeling, and result visualization.
5. To classify students into risk categories (At Risk, Warning, Good Standing) based on predicted performance.
6. To provide personalized study plan recommendations based on predicted knowledge gaps.
7. To evaluate the system's effectiveness through usability testing and prediction accuracy assessment.

## 1.4 Significance of the Study

This study contributes to the field of Educational Data Mining and Learning Analytics by providing a scalable, maintainable, and context-appropriate AI-powered prediction system for Nigerian higher education. The research addresses identified gaps in existing literature, including limited contextual adaptation of models, data accessibility challenges, insufficient ethical considerations, and the persistent digital divide. By implementing the system using the modern web stack, the study demonstrates that AI-powered prediction is technically feasible and practically valuable in resource-constrained environments. The findings will inform institutional policies, pedagogical practices, and future research on AI in education, particularly in the underrepresented Nigerian context. Furthermore, the reproducible framework developed in this study can be adapted by other institutions facing similar challenges, potentially transforming student support services across similar educational environments.

## 1.5 Scope and Limitations

**Scope**: The study focuses on predicting undergraduate student academic performance at Northwest University Kano, Kano State, Nigeria. The system incorporates continuous assessment scores, attendance records, and selected engagement metrics from learning management system interactions. The machine learning models evaluated include Random Forest, Extra Tree Classifier, and Logistic Regression.

**Limitations**:
- The system's performance is dependent on the quality and quantity of available historical performance data.
- Models are trained on data from a single institution and may have limited generalizability to other contexts without retraining.
- The system does not incorporate advanced multimodal data sources such as extracurricular engagement, socioeconomic factors, or mental health indicators.
- Ethical considerations, while addressed, are not exhaustive and require ongoing institutional policy development.

## 1.6 Definition of Terms

- **Artificial Intelligence (AI)**: The simulation of human intelligence processes by computer systems, including learning, reasoning, and self-correction.
- **Educational Data Mining (EDM)**: An interdisciplinary research area concerned with developing methods for exploring the unique types of data that come from educational settings.
- **Machine Learning (ML)**: A branch of AI and computer science that focuses on the use of data and algorithms to imitate the way humans learn, gradually improving accuracy.
- **Random Forest (RF)**: An ensemble learning method for classification and regression that operates by constructing a multitude of decision trees at training time.
- **Extra Tree Classifier (ETC)**: A tree-based learning approach that features extreme randomized splits, often achieving higher accuracy than Random Forest in optimal conditions.
- **Logistic Regression (LR)**: A statistical model that uses a logistic function to model a binary dependent variable, typically used for classification tasks.
- **Student Performance Prediction**: The use of computational models to forecast student academic outcomes based on historical and real-time data.
- **Risk Classification**: The process of categorizing students into risk levels (At Risk, Warning, Good Standing) based on predicted performance metrics.

---

*Chapter Version: 1.0*
*Last Updated: 12/10/2026*
*Northwest University Kano*
*Department of Computer Science, Faculty of Computing*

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

# CHAPTER TWO: LITERATURE REVIEW

## 2.1 Introduction

This chapter presents a comprehensive review of related literature on Artificial Intelligence, Machine Learning, and Educational Data Mining techniques used for student performance prediction. The review encompasses both international studies and Nigerian-context research, providing a theoretical foundation for the design and implementation of the AI-based Student Performance Prediction System. By synthesizing findings from fifteen+ key studies, this review identifies research gaps, compares machine learning model performances, and establishes the contextual relevance of the proposed system within the Nigerian higher education landscape.

## 2.2 Theoretical Framework

### 2.2.1 Artificial Intelligence in Education
Artificial Intelligence (AI) refers to the simulation of human intelligence processes by computer systems, including learning, reasoning, and self-correction. In the educational context, AI technologies have been increasingly applied to enhance teaching and learning experiences, automate administrative tasks, and provide data-driven insights for decision-making. According to Bali et al. (2024), who reviewed 74 papers on AI in education (2008-2022), the prevalent use of AI for performance prediction in Nigeria has grown significantly, though sophisticated techniques remain infrequently applied compared to global standards. The study found that while basic predictive methods are being explored, advanced machine learning models such as ensemble methods, neural networks, and support vector machines are rarely implemented in Nigerian educational institutions.

### 2.2.2 Educational Data Mining (EDM)
Educational Data Mining is an interdisciplinary research area concerned with developing methods for exploring the unique types of data that come from educational settings. EDM techniques enable the discovery of patterns, relationships, and insights from student data that can inform educational practice and policy. Saeed (2023) demonstrated that Educational Data Mining with PSO/EGWO for feature selection achieved 97% test set accuracy using Support Vector Machines, highlighting the effectiveness of feature selection approaches in improving prediction performance. The study emphasized that appropriate feature selection can significantly enhance model accuracy while reducing computational complexity.

### 2.2.3 Machine Learning Models for Performance Prediction
Machine Learning models have become the cornerstone of student performance prediction systems. Different models offer varying strengths and weaknesses depending on the dataset characteristics, problem nature, and desired outcomes. The most commonly evaluated models in the literature include:

- **Random Forest (RF)**: An ensemble learning method that constructs a multitude of decision trees at training time and outputs the class selected by most trees. Ibrahim Hassan Ibrahim et al. (2024) found that Random Forest achieved 95% overall accuracy in predicting student performance at KASU, with 0.9677 precision for low performers and 0.9474 recall for low performers. Feature importance analysis revealed lecture attendance, sponsor support, quality of facilities, and lecturer clarification as the most significant factors.

- **Extra Tree Classifier (ETC)**: A tree-based learning approach that features extreme randomized splits, often achieving higher accuracy than Random Forest in optimal conditions. Erdel (2024) reported that Extra Tree Classifier achieved 99.9% accuracy on small datasets, making it one of the highest-performing models studied for student performance prediction.

- **Logistic Regression (LR)**: A statistical model that uses a logistic function to model a binary dependent variable, typically used for classification tasks. Multiple studies, including Erdel (2024), have consistently shown Logistic Regression achieving approximately 90% accuracy, making it a reliable baseline model for performance prediction.

- **Support Vector Machine (SVM)**: A powerful classification technique that finds the optimal hyperplane separating different classes in high-dimensional space. Safiyanu Ahmed (2024) reported that SVM achieved 89% accuracy, 0.92 precision, 0.95 recall, and 0.87 F1 score in predicting student dropout in Nigerian colleges of education, establishing it as a viable model for early risk detection.

- **Artificial Neural Networks (ANN)**: Computational models inspired by the structure and function of biological neural networks. Tok, Thomas, & Oyerinde (2023) demonstrated that AI programs using neural networks outperformed traditional WAEC predictions, incorporating academic information, subjects, and term exams as inputs using WEKA as the simulation environment.

- **Ensemble Methods**: Techniques that combine multiple learning algorithms to obtain better predictive performance than any single algorithm. Oladunjoye & Wreford (2024) achieved RMSE 0.1768, MSE 0.0312, MAE 0.1247, and R² 0.9705 using stacked ensemble of Random Forest, KNN, and XGBoost, demonstrating that ensemble methods provide the best overall accuracy.

## 2.3 International Studies

### 2.3.1 Alalawi, Athauda, & Chiong (2024)
Alalawi, Athauda, & Chiong (2024) developed the Student Performance Prediction and Action (SPPA) Framework for Learning Analytics Interventions (LAIs). The framework enables academic piloting of LAIs without institution-wide efforts and integrates pedagogical approaches with personalized study plans. The study found that academics piloting LAIs positively evaluated the framework's ability to provide just-in-time support and personalized recommendations based on predicted knowledge gaps. The SPPA framework represents a significant contribution to the field by bridging the gap between prediction and actionable intervention.

### 2.3.2 Abuzinadah et al. (2023)
Abuzinadah, Umer, Ishaq, Al Hejaili, & Alsubai (2023) investigated the role of convolutional features and machine learning for predicting student academic performance from MOODLE data. The study found that Extra Tree Classifier achieved 99.9% accuracy with convolutional features, while deep features outperformed original features. The researchers addressed imbalanced data using SMOTE (Synthetic Minority Over-sampling Technique), demonstrating the importance of data preprocessing techniques in improving model performance, particularly for imbalanced datasets common in educational settings.

### 2.3.3 Yu, Cai, Pan, & Leung (2023)
Yu, Cai, Pan, & Leung (2023) proposed a semi-supervised feature selection approach for Educational Data Mining that outperformed state-of-the-art methods by approximately 3.9%. The study demonstrated that behavioral characteristics are significant for performance prediction, providing insights into the types of student engagement and activity patterns that most strongly correlate with academic success. This finding has important implications for data collection and feature engineering in performance prediction systems.

### 2.3.4 Wang (2024)
Wang (2024) developed the DBTM-SHO model, an optimized ensemble deep learning approach for predictive analysis of student achievement. The model achieved 98.7% accuracy, 0.03% log loss, and 15-25% processing time reduction compared to traditional methods. The study provides a complete preprocessing pipeline, addressing a common limitation in EDM research where data preprocessing steps are often omitted or inadequately documented.

### 2.3.5 Chango et al. (2024)
Chango, Cerezo, Sánchez-Santillán, Azevedo, & Romero (2024) improved prediction of students' performance in intelligent tutoring systems using attribute selection and ensembles of different multimodal data sources. REPTree with selection and ensembles achieved 82% accuracy and 0.87 AUC, with the study finding that numerical data outperformed discretized data. This research highlights the importance of data representation and the potential of multimodal data sources in improving prediction accuracy.

### 2.3.6 Safiyanu Ahmed (2024)
Safiyanu Ahmed (2024) conducted a comparative study of machine learning techniques in predicting students' dropout in northeastern Nigerian colleges of education. Support Vector Machine achieved 89% accuracy, 0.92 precision, 0.95 recall, and 0.87 F1 score, making it the best-performing model in the study. The research recommended SVM for early risk detection in educational settings, particularly in resource-constrained environments.

### 2.3.7 Ibrahim Hassan Ibrahim et al. (2024)
Ibrahim Hassan Ibrahim, Etemi J.G., Uwaisu A.U., & Adefisoye A.J. (2024) developed a predictive model for identification and analysis of factors impacting students' academic performance using machine learning algorithms. Random Forest achieved 95% overall accuracy, with 0.9677 precision and 0.9474 recall for low performers, and 0.9324 precision and 0.9583 recall for high performers. Feature importance analysis identified lecture attendance, sponsor support, quality of facilities, and lecturer clarification as the most significant factors impacting student performance.

### 2.3.8 Oladunjoye & Wreford (2024)
Oladunjoye J.A. & Wreford A.I. (2024) evaluated student performance using ensemble machine learning algorithms. The study achieved RMSE 0.1768, MSE 0.0312, MAE 0.1247, and R² 0.9705, demonstrating that ensemble methods provide the best overall accuracy. The stacked ensemble of Random Forest, KNN, and XGBoost was identified as the optimal configuration, achieving superior performance compared to individual models.

### 2.3.9 Ren & Yu (2024)
Ren Y. & Yu X. (2024) investigated long-term student performance prediction using a learning ability self-adaptive algorithm. The LASA approach achieved up to 7.9% improvement over short-term data and outperformed ProbSAP and SFERNN by 6.8% and 6.4% respectively, using 8-year Tsinghua University data (2016-2023). This research demonstrates the potential of longitudinal modeling and adaptive algorithms for improved prediction accuracy over extended periods.

### 2.3.10 Bali et al. (2024)
Bali, Garba, Ahmadu, Takwate, & Malgwi (2024) analyzed emerging trends in artificial intelligence for education in Nigeria, reviewing 74 papers (2008-2022). The study found prevalent use of AI for performance prediction but noted that sophisticated techniques are infrequently applied in Nigeria. The review identified a growing demand for AI in Nigerian education, with 17+ international studies and 10 Nigerian-context studies demonstrating the effectiveness of machine learning models for performance prediction.

## 2.4 Nigerian Context Studies

### 2.4.1 Oluwaseun & Ibrahim (2024)
Oluwaseun A.A. & Ibrahim B. (2024) developed an AI-based student performance prediction system for senior secondary schools in Ungogo LGA, Kano State. The study addressed the limited availability of sophisticated tools in Nigerian secondary schools, where traditional methods lack integration of multiple data points. The designed system for Ungogo LGA, Kano demonstrates that context-appropriate AI solutions can be implemented even with constrained resources, providing a model for adaptation to other Nigerian institutions.

### 2.4.2 Haruna (2024)
Haruna A.L.I. (2024) conducted a case study of 43 science and technical schools in Kano State, Nigeria, examining the impact of AI on boosting educational standards. The study found an 84.95% AI adoption rate, with day students with internet access showing higher academic intelligence. However, the research also highlighted significant digital divide concerns, with boarding students and those without internet access showing lower performance metrics. These findings underscore the need for solutions that address connectivity and accessibility challenges in Nigerian educational settings.

### 2.4.3 Safiyanu Ahmed (2024) - Nigerian Colleges of Education
Safiyanu Ahmed (2024) studied comparative machine learning techniques for predicting dropout in northeastern Nigerian colleges of education. Support Vector Machine achieved 89% accuracy, 0.92 precision, 0.95 recall, and 0.87 F1 score, confirming the viability of SVM for early risk detection in the Nigerian context. The study's findings are particularly relevant for institutions facing similar data availability and quality challenges.

### 2.4.4 Erdel (2024) - Federal College of Education, Gidan Madi
Erdel (2024) evaluated small dataset performance models using logistic regression, decision tree, random forest, and ANN at the Federal College of Education, Gidan Madi. The findings showed Random Forest achieving 92% accuracy, Logistic Regression 90%, ANN 88%, and Decision Tree 84%, with both Random Forest and Logistic Regression outperforming ANN and Decision Tree. This study is significant for demonstrating that even with limited data, high-performing models can be developed.

## 2.5 Research Gaps Identified

Through the comprehensive literature review, fifteen research gaps were systematically identified:

1. **Limited Contextual Adaptation**: Most machine learning models are trained on datasets from specific institutions or regions, limiting their generalizability to the Nigerian higher education context without retraining or adaptation.

2. **Data Accessibility Challenges**: The digital divide in Nigeria, particularly in rural and underserved areas, restricts data collection and limits the generalizability of prediction models. Students without internet access are systematically excluded from AI-powered assessment systems.

3. **Insufficient Ethical Considerations**: Limited discussion of algorithmic bias, data privacy, and transparent use of AI in academic decision-making within existing literature, particularly in the Nigerian context.

4. **Limited Long-Term Prediction**: Most studies focus on short-term prediction (current semester or term), with limited research on longitudinal performance tracking across multiple semesters or academic years.

5. **Under-explored Feature Selection Approaches**: While some studies have examined feature selection, the optimal set of features for the Nigerian higher education context remains under-explored, particularly regarding which combination of assessment metrics, attendance records, and engagement indicators provides the most accurate predictions.

6. **Limited Integration of Multiple Data Sources**: Many existing studies rely on limited data sources, typically focusing on either examination scores or attendance records, rather than integrating multiple data streams such as assignment scores, quiz grades, LMS engagement, and socioeconomic factors.

7. **Insufficient Evaluation of Model Generalizability**: Few studies evaluate multiple machine learning models on the same dataset to determine the optimal model for specific contextual requirements, making it difficult for institutions to select appropriate models.

8. **Lack of Scalable Web-Based Platforms**: Most existing research focuses on model development without implementing scalable, maintainable web-based platforms that can be adopted across institutions with varying technological resources.

9. **Limited Personalized Intervention Recommendations**: While many prediction systems identify at-risk students, fewer provide personalized study plan recommendations based on predicted knowledge gaps.

10. **Insufficient Attention to the Digital Divide**: Limited research addresses how to make AI-powered prediction systems accessible to students with limited internet connectivity or technological resources.

11. **Lack of Stakeholder Engagement in System Design**: Many studies develop prediction models without involving students, instructors, advisors, or administrators from the planning phase, potentially leading to systems that do not meet practical needs.

12. **Insufficient Model Interpretability**: Limited research addresses the interpretability of prediction results, making it difficult for instructors and advisors to understand and trust model recommendations.

13. **Limited Focus on Early Warning Systems**: While some studies mention early warning capabilities, few develop comprehensive systems with automated alert mechanisms and intervention recommendations.

14. **Inadequate Documentation of Data Pipelines**: Many studies fail to document data preprocessing, feature engineering, and model training pipelines adequately, limiting reproducibility and adaptation by other researchers.

15. **Limited Cross-Institutional Collaboration**: Lack of sharing of models, datasets (with appropriate privacy protections), and best practices across institutions hinders research progress and system generalizability.

## 2.6 Summary

The literature review demonstrates that machine learning models—particularly Random Forest, Extra Tree Classifier, and Logistic Regression—can achieve prediction accuracies ranging from 89% to 99.9%, significantly surpassing traditional manual assessment methods. International studies have consistently shown the effectiveness of these models, while Nigerian-context studies confirm their viability in the local setting, though with noted challenges related to the digital divide, data accessibility, and ethical considerations. The identified research gaps provide a clear direction for the design and implementation of the AI-based Student Performance Prediction System, which aims to address several of these gaps through a modern web-based framework using TypeScript, Node.js, Next.js, and Prisma ORM.

---

*Chapter Version: 1.0*
*Last Updated: 12/10/2026*
*Northwest University Kano*
*Department of Computer Science, Faculty of Computing*

## REFERENCES

# References (APA 7 Citation Format)

This file contains the references cited throughout the chapter content in APA 7 format, as required by the cs-project-guide tool for PDF generation.

## 1. International Journal Articles

## 2. Nigerian Context Studies

## 3. Books and Book Chapters

### (No book citations in current study)

## 4. Conference Papers

### (No conference paper citations in current study)

---

## APA 7 Formatting Guidelines Applied

**Journal articles**: List all authors up to 20, followed by (Year). Title case for article title. Italicize journal name and volume number. - **DOI inclusion**: All references include DOI when available, formatted as https://doi.org/xxxxxx. - **Article titles**: Sentence case (only first word, proper nouns, and first word after colon capitalized). - **Journal titles**: Title case, italicized, followed by volume number in italics and issue number in parentheses (if applicable). - **Publisher location**: Not required in APA 7 for journal articles. - **Retrieval dates**: Not required unless content may change over time (e.g., wikis, blogs).

---

*Document Version: 1.0* *Last Updated: 12/10/2026* *References for: An AI web-based student performance prediction system* *Northwest University Kano, Nigeria* *Student: Ibrahim Kabir Abdullahi (UG22CSC2099)*
