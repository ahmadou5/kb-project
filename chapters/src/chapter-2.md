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