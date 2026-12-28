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