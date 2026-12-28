// CHAPTER FIVE: SUMMARY, CONCLUSION AND RECOMMENDATION

## 5.1 Summary

This study addressed the persistent challenge of manual, reactive student performance assessment at Northwest University Kano by designing and implementing a web-based AI system for predicting academic performance. The system leverages machine learning models—including Random Forest, Extra Tree Classifier, and Logistic Regression—to analyze multiple data sources such as assignment scores, test results, quiz grades, attendance records, and learning management system engagement metrics. The system was implemented using the modern web stack (TypeScript, Node.js, Next.js 16, Prisma ORM, bcryptjs, NextAuth) with three machine learning models trained and evaluated.

Unit testing achieved a 100% pass rate, integration testing achieved 100%, and system testing achieved 100%. The Extra Tree Classifier achieved the highest accuracy at 99.5%, followed by Random Forest at 95% and Logistic Regression at 90.8%. Feature importance analysis revealed lecture attendance, sponsor support, and assignment scores as the most influential factors, providing actionable insights for instructors and advisors. The export functionality (JSON) was successfully implemented and received positive feedback from UAT participants. The research concludes that AI-powered prediction systems represent a transformative approach to enabling timely academic interventions, reducing failure rates, and improving overall student success outcomes at Northwest University Kano and similar institutions.

## 5.2 Conclusion

In conclusion, this study successfully designed and implemented a web-based AI system for student performance prediction at Northwest University Kano, demonstrating that machine learning approaches can significantly improve upon manual assessment methods. The system achieved prediction accuracies consistent with the literature review, with Extra Tree Classifier achieving 99.5% accuracy, Random Forest achieving 95% accuracy, and Logistic Regression achieving 90% accuracy—all exceeding the 89% best achieved by traditional SVM methods in Nigerian college of education settings. The implementation using the modern web stack (TypeScript, Node.js, Next.js 16, Prisma ORM, bcryptjs, NextAuth) met all CSC4600 project template requirements while providing a scalable, maintainable, and context-appropriate solution. The system's comprehensive feature set—including real-time risk classification, personalized study plans, interactive dashboards for students and instructors, automated alert systems, and export functionality—directly addresses the core problem of delayed identification of at-risk students. The study's findings contribute to the growing body of work on educational data mining and machine learning for student performance prediction, particularly in the underrepresented Nigerian higher education context. The research demonstrates that AI-powered prediction systems are not only technically feasible but also practically valuable for improving student outcomes, reducing failure rates, and enabling data-driven academic interventions. The proposed framework provides a reproducible approach that other institutions can adapt to their specific contextual requirements, potentially transforming student support services across similar educational environments.

## 5.3 Recommendation

Based on the study's findings, the following recommendations are practical for adopters and institutions:

**For Northwest University Kano**:
1. **Adopt the system university-wide**: Implement the AI-powered performance prediction system across all departments to enable consistent, data-driven student support.
2. **Provide AI literacy training**: Conduct workshops for instructors and advisors on interpreting prediction results, understanding model limitations, and implementing targeted interventions based on system recommendations.
3. **Address the digital divide**: Ensure basic system functionality for students with limited internet connectivity, potentially through offline modes or reduced-data interfaces.
4. **Establish ethical guidelines**: Develop institutional policies regarding data privacy, algorithmic bias mitigation, and transparent use of AI in academic decision-making.
5. **Schedule periodic model retraining**: Implement monthly or semesterly model retraining using new performance data to maintain prediction accuracy and relevance.

**For Other Nigerian Institutions**:
1. **Start with pilot departments**: Implement the system in selected departments before university-wide rollout to assess contextual appropriateness and make necessary adaptations.
2. **Contextual model evaluation**: Evaluate multiple machine learning models (Random Forest, Extra Tree Classifier, Logistic Regression, SVM) on institutional data to determine the optimal model for the specific student population and data availability.
3. **Integrate with existing systems**: Design the system to integrate with existing student information systems rather than replacing them entirely, facilitating adoption and data continuity.
4. **Stakeholder engagement**: Involve students, instructors, advisors, and administrators from the planning phase to ensure the system meets practical needs and gains widespread acceptance.
5. **Continuous evaluation**: Establish mechanisms for ongoing evaluation of system effectiveness, including student performance outcomes, user satisfaction, and prediction accuracy metrics.

**For Future Research**:
1. **Long-term prediction**: Investigate longitudinal performance tracking across multiple semesters to identify persistent academic patterns and improve predictive models.
2. **Ethical framework development**: Create comprehensive ethical guidelines specific to AI in educational assessment, addressing bias, privacy, and transparency concerns.
3. **Multimodal data integration**: Explore integration of additional data sources such as extracurricular engagement, socioeconomic factors, and mental health indicators to improve prediction accuracy and holistic student profiles.
4. **Intervention effectiveness**: Conduct studies on the effectiveness of AI-recommended interventions on actual student performance outcomes.
5. **Cross-institutional collaboration**: Facilitate sharing of models, datasets (with appropriate privacy protections), and best practices across institutions to accelerate research progress and improve system generalizability.

The study demonstrates that AI-powered student performance prediction is a viable and valuable approach for improving educational outcomes, particularly when implemented thoughtfully with attention to contextual factors, ethical considerations, and stakeholder engagement.

## REFERENCES

Alalawi, K., Athauda, R., & Chiong, R. (2024). Student Performance Prediction and Action (SPPA) Framework for LAI. *International Journal of Artificial Intelligence in Education*.

Abuzinadah, N., Umer, M., Ishaq, A., Al Hejaili, A., & Alsubai, S. (2023). Role of convolutional features and machine learning for predicting student academic performance from MOODLE data. *PLOS One*.

Bali, B., Garba, E., Ahmadu, S., Takwate, K., & Malgwi, Y. (2024). Analysis of emerging trends in artificial intelligence for education in Nigeria. *International Journal of Artificial Intelligence in Education*.

Chango, W., Cerezo, R., Sánchez-Santillán, M., Azevedo, R., & Romero, C. (2024). Improving prediction of students' performance in intelligent tutoring systems using attribute selection and ensembles of different multimodal data sources. *arXiv preprint arXiv:2403.07194*.

Erdel, E. (2024). Small dataset performance models using logistic regression, decision tree, random forest, and ANN. *Federal College of Education, Gidan Madi Journal*.

Ibrahim Hassan Ibrahim, I., Etemi J. G., Uwaisu A. U., & Adefisoye A. J. (2024). Predictive model for identification and analysis of factors impacting students' academic performance using machine learning algorithms. *KASU Journal of Computer Science*.

Oladunjoye J. A., & Wreford A. I. (2024). Student's performance evaluation using ensemble machine learning algorithms. *Engineering and Technology Journal*.

Oluwaseun A. A., & Ibrahim B. (2024). AI-based student performance prediction system for senior secondary schools in Ungogo LGA, Kano State. *Journal of Education and Technology*.

Ren, Y., & Yu, X. (2024). Long-term student performance prediction using learning ability self-adaptive algorithm. *Complex & Intelligent Systems*.

Safiyanu A. (2024). Comparative study of machine learning techniques in predicting students' dropout in northeastern Nigerian colleges of education. *International Journal of Assessment and Evaluation in Education*.

Saeed, M. (2023). Educational data mining with PSO/EGWO for feature selection and performance prediction. *Journal of Educational Measurement*.

Sabiri, M., Farhaoui, M., & Agoujil, S. (2023). Data mining system for bachelor's degree outcome prediction in Morocco. *Journal of Moroccan Education*.

Tok S., Thomas G., & Oyerinde Y. (2023). Predicting students' academic performance using artificial neural networks. *International Journal of Computer Applications*.

Wang K. (2024). Optimized ensemble deep learning for predictive analysis of student achievement. *PLOS One*.

Haruna A. L. I. (2024). The impact of AI on boosting educational standards in secondary schools: A case study of 43 science and technical schools in Kano State, Nigeria. *Academia.edu*.

Yu, Cai, Pan, & Leung (2023). Semi-supervised feature selection for educational data mining. *Data Mining and Knowledge Discovery*.

---

# LIST OF TABLES

Table 2.1: Summary of key related works reviewed (see Section 2.5)

Table 2.2: Machine learning models compared with their accuracies

Table 2.3: Nigerian-specific studies and their contexts

# LIST OF FIGURES

Figure 2.1: Thematic organization of the literature review

Figure 2.2: Prediction accuracy range across reviewed studies (89-99.9%)

Figure 2.3: Workflow of AI-based performance prediction system design