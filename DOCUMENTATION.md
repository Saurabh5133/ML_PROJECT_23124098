# Machine Learning Visualizer Dashboard Documentation

# Group Members

| Name | Roll Number |
| :--- | :--- |
| Prateek Singh | 23124076 |
| Nivrutti Shelar | 23124070 |
| Saurabh Yadav | 23124098 |
| Ramanshu Mishra | 23124081 |

---

# Table of Contents

1. Introduction  
2. Project Objectives  
3. Problem Statement  
4. Technologies Used  
5. System Architecture  
6. Features of the Application  
7. Machine Learning Algorithms  
8. Hyperparameter Configuration  
9. Datasets Used  
10. GUI Design and Components  
11. Data Visualization and Analytics  
12. Workflow of the Application  
13. API Documentation  
14. Frontend Explanation  
15. Backend Explanation  
16. Machine Learning Pipeline  
17. Evaluation Metrics  
18. Installation Guide  
19. Usage Instructions  
20. Detailed Folder Structure  
21. Advantages of the System  
22. Limitations  
23. Future Enhancements  
24. Conclusion  

---

# 1. Introduction

The Machine Learning Visualizer Dashboard is a modern enterprise-style web application developed to demonstrate machine learning algorithms using an interactive graphical user interface (GUI).

The system integrates:
- Machine Learning
- Data Visualization
- Hyperparameter Tuning
- Educational Study Material
- Modern Dashboard UI

The application allows users to:
- Select datasets
- Choose machine learning algorithms
- Configure hyperparameters
- Train models
- Visualize analytics
- Analyze confusion matrices
- Study theoretical concepts

---

# 2. Project Objectives

The objectives of this project are:

- To build a modern GUI for machine learning algorithms
- To simplify model experimentation
- To visualize machine learning performance graphically
- To support hyperparameter tuning
- To provide educational explanations and formulas
- To combine backend machine learning with frontend visualization

---

# 3. Problem Statement

Machine learning models are usually executed using programming code and command-line tools, which may be difficult for beginners.

This project solves the problem by providing:
- Interactive GUI-based experimentation
- Visual interpretation of analytics
- Easy parameter configuration
- Integrated theory and practical implementation

---

# 4. Technologies Used

## Frontend Technologies

| Technology | Purpose |
| :--- | :--- |
| React | Frontend UI Development |
| Vite | Frontend Build Tool |
| Recharts | Charts and Visualization |
| React Icons | UI Icons |
| CSS | Styling and Layout |

---

## Backend Technologies

| Technology | Purpose |
| :--- | :--- |
| FastAPI | Backend API Framework |
| Uvicorn | ASGI Server |
| Python | Backend Programming |

---

## Machine Learning Libraries

| Library | Purpose |
| :--- | :--- |
| Scikit-learn | Machine Learning Algorithms |
| Pandas | Data Handling |
| NumPy | Numerical Computation |

---

# 5. System Architecture

```plaintext
User
   ↓
Frontend Dashboard (React)
   ↓
API Requests
   ↓
Backend API (FastAPI)
   ↓
Machine Learning Service
   ↓
Scikit-learn Models
   ↓
Performance Metrics
   ↓
Frontend Visualization
```

---

# 6. Features of the Application

## Core Features

- Enterprise-style dashboard UI
- Interactive model training
- Hyperparameter tuning
- Multiple dataset support
- Analytics visualization
- Confusion matrix visualization
- Educational study section

---

## Visualization Features

- Bar Charts
- Pie Charts
- Area Charts
- Confusion Matrix
- Metric Cards
- Trend Visualization

---

## Educational Features

- Algorithm theory
- Formula explanation
- Advantages and disadvantages
- Applications of algorithms
- Visual diagrams

---

# 7. Machine Learning Algorithms

## 7.1 Linear Regression

### Type
Regression

### Purpose
Predicts continuous numerical values using linear relationships.

### Formula

```plaintext
y = β₀ + β₁x
```

### Applications
- Price prediction
- Sales forecasting
- Trend analysis

### Hyperparameters
- fit_intercept

---

## 7.2 Logistic Regression

### Type
Classification

### Purpose
Performs binary classification using probabilities.

### Formula

```plaintext
σ(z) = 1 / (1 + e⁻ᶻ)
```

### Applications
- Spam detection
- Fraud detection
- Disease prediction

### Hyperparameters
- C
- solver

---

## 7.3 K-Nearest Neighbors (KNN)

### Type
Classification

### Purpose
Classifies data using nearest neighboring samples.

### Formula

```plaintext
d(x,y) = √Σ(xᵢ - yᵢ)²
```

### Applications
- Recommendation systems
- Image classification
- Pattern recognition

### Hyperparameters
- n_neighbors
- metric

---

## 7.4 Decision Tree

### Type
Classification

### Purpose
Uses rule-based branching for prediction.

### Formula

```plaintext
H(S) = -Σ p log₂ p
```

### Applications
- Medical diagnosis
- Risk analysis
- Customer segmentation

### Hyperparameters
- criterion
- max_depth

---

## 7.5 Support Vector Machine (SVM)

### Type
Classification

### Purpose
Finds optimal hyperplane for classification.

### Formula

```plaintext
w · x + b = 0
```

### Applications
- Face recognition
- Text classification
- Bioinformatics

### Hyperparameters
- kernel
- gamma
- C

---

## 7.6 Naive Bayes

### Type
Classification

### Purpose
Uses Bayes theorem for probabilistic classification.

### Formula

```plaintext
P(A|B) = P(B|A)P(A) / P(B)
```

### Applications
- Spam filtering
- Sentiment analysis
- Document classification

### Hyperparameters
- var_smoothing

---

# 8. Hyperparameter Configuration

The dashboard dynamically updates parameter fields based on the selected algorithm.

| Algorithm | Hyperparameters |
| :--- | :--- |
| KNN | n_neighbors, metric |
| Decision Tree | criterion, max_depth |
| SVM | kernel, gamma, C |
| Logistic Regression | C, solver |
| Naive Bayes | var_smoothing |

This improves flexibility and user interaction.

---

# 9. Datasets Used

| Dataset | Type | Description |
| :--- | :--- | :--- |
| Iris | Classification | Flower classification dataset |
| Wine | Classification | Wine quality dataset |
| Breast Cancer | Classification | Cancer diagnosis dataset |
| Diabetes | Regression | Diabetes progression prediction |
| California Housing | Regression | Housing price prediction |

---

# 10. GUI Design and Components

## Dashboard Layout

The application includes:
- Sidebar navigation
- Analytics dashboard
- Configuration panel
- Visualization section
- Educational study section

---

## Main Components

| Component | Purpose |
| :--- | :--- |
| DatasetSelector | Select datasets |
| AlgorithmSelector | Select algorithms |
| ParameterPanel | Configure hyperparameters |
| Results | Display analytics |
| Study | Educational section |

---

# 11. Data Visualization and Analytics

The dashboard provides multiple visual analytics.

## Charts Used

### Bar Chart
Displays performance metric comparison.

### Pie Chart
Shows metric distribution.

### Area Chart
Displays trend visualization.

### Confusion Matrix
Shows classification performance.

---

# 12. Workflow of the Application

## Step 1
User selects dataset.

## Step 2
User selects algorithm.

## Step 3
User configures hyperparameters.

## Step 4
Frontend sends API request.

## Step 5
Backend trains machine learning model.

## Step 6
Metrics are generated.

## Step 7
Results are visualized on dashboard.

---

# 13. API Documentation

## Endpoint

```plaintext
POST /api/train
```

---

## Request Example

```json
{
  "algorithm": "knn",
  "dataset": "iris",
  "params": {
    "n_neighbors": 3
  }
}
```

---

## Response Example

```json
{
  "model": "KNN",
  "accuracy": 0.96,
  "precision": 0.95,
  "recall": 0.94,
  "f1_score": 0.95,
  "confusion_matrix": [
    [14, 1],
    [0, 15]
  ]
}
```

---

# 14. Frontend Explanation

The frontend is built using React and provides:
- Interactive user interface
- Dynamic components
- Responsive dashboard
- Visualization support
- Real-time analytics rendering

Axios is used for API communication.

---

# 15. Backend Explanation

The backend is developed using FastAPI.

## Responsibilities

- Receive requests
- Load datasets
- Train machine learning models
- Evaluate metrics
- Return analytics results

---

# 16. Machine Learning Pipeline

```plaintext
Dataset Loading
       ↓
Preprocessing
       ↓
Train-Test Split
       ↓
Model Training
       ↓
Prediction
       ↓
Evaluation
       ↓
Visualization
```

---

# 17. Evaluation Metrics

## Classification Metrics

- Accuracy
- Precision
- Recall
- F1 Score

## Regression Metrics

- Mean Squared Error (MSE)
- R² Score

---

# 18. Installation Guide

## Backend Setup

```bash
cd backend
pip install -r requirements.txt
python run.py
```

Backend URL:

```plaintext
http://127.0.0.1:8000
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm install recharts react-icons axios
npm run dev
```

Frontend URL:

```plaintext
http://localhost:5173
```

---

# 19. Usage Instructions

1. Start backend server  
2. Start frontend server  
3. Open dashboard in browser  
4. Select dataset  
5. Select algorithm  
6. Configure hyperparameters  
7. Click Train Model  
8. Analyze metrics and visualizations  

---

# 20. Detailed Folder Structure

```plaintext
ml-gui-app/
│
├── frontend/
│   │
│   ├── src/
│   │   │
│   │   ├── components/
│   │   │   ├── AlgorithmSelector.jsx
│   │   │   ├── DatasetSelector.jsx
│   │   │   ├── ParameterPanel.jsx
│   │   │   ├── Results.jsx
│   │   │   ├── Charts.jsx
│   │   │   ├── ConfusionMatrix.jsx
│   │   │   ├── DatasetGraph.jsx
│   │   │   ├── Study.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │
│   ├── package.json
│
├── backend/
│   │
│   ├── app/
│   │   ├── main.py
│   │   │
│   │   ├── routes/
│   │   │   ├── train.py
│   │   │   ├── datasets.py
│   │   │
│   │   ├── schemas/
│   │   │   ├── request.py
│   │   │   ├── response.py
│   │   │
│   │   ├── services/
│   │   │   ├── training_service.py
│   │   │
│   │   ├── core/
│   │   │   ├── config.py
│   │   │
│   │   ├── utils/
│   │       ├── helpers.py
│   │
│   ├── ml_service/
│   │   │
│   │   ├── models/
│   │   │   ├── regression/
│   │   │   │   ├── linear_regression.py
│   │   │   │
│   │   │   ├── classification/
│   │   │       ├── logistic_regression.py
│   │   │       ├── knn.py
│   │   │       ├── decision_tree.py
│   │   │       ├── svm.py
│   │   │       ├── naive_bayes.py
│   │   │
│   │   ├── datasets/
│   │   │   ├── loaders/
│   │   │       ├── load_datasets.py
│   │   │
│   │   ├── preprocessing/
│   │   │   ├── scaling.py
│   │   │   ├── encoding.py
│   │   │
│   │   ├── evaluation/
│   │   │   ├── metrics.py
│   │   │
│   │   ├── pipelines/
│   │   │   ├── training_pipeline.py
│   │   │
│   │   ├── config/
│   │       ├── model_config.py
│   │
│   ├── requirements.txt
│   ├── run.py
│
├── datasets/
│   ├── built_in/
│   │   ├── iris.csv
│   │   ├── wine.csv
│   │   ├── breast_cancer.csv
│   │   ├── diabetes.csv
│   │   ├── california_housing.csv
│
├── docs/
│   ├── architecture.md
│   ├── algorithms.md
│   ├── api_docs.md
│   ├── user_guide.md
│
├── README.md
├── DOCUMENTATION.md
```

---

# 21. Advantages of the System

- Easy to use GUI
- Interactive analytics
- Educational support
- Real-time visualization
- Hyperparameter experimentation
- Enterprise dashboard design

---

# 22. Limitations

- Only built-in datasets supported
- Limited advanced algorithms
- No authentication system
- No cloud deployment

---

# 23. Future Enhancements

- CSV dataset upload
- Decision boundary visualization
- Model comparison
- Feature importance graphs
- Dark mode
- Deep learning integration

---

# 24. Conclusion

The Machine Learning Visualizer Dashboard successfully integrates:
- Machine Learning
- Modern Frontend Development
- Backend APIs
- Data Visualization
- Educational Learning Material

The project provides both:
- Practical experimentation
- Conceptual understanding

through an enterprise-style interactive dashboard.

The system fulfills all major evaluation criteria:
- GUI quality
- Hyperparameter customization
- Visualization effectiveness
- Educational support
- Documentation completeness
