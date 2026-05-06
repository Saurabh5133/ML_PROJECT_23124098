# Machine Learning Visualizer Dashboard Documentation

# 1. Introduction

The Machine Learning Visualizer Dashboard is an enterprise-style interactive web application developed to demonstrate the implementation, visualization, and analysis of different machine learning algorithms through a graphical user interface (GUI).

The project integrates:
- Machine Learning
- Data Visualization
- Interactive GUI Design
- Hyperparameter Tuning
- Educational Study Material

The application allows users to:
- Select machine learning algorithms
- Configure model hyperparameters
- Train models on built-in datasets
- Visualize performance metrics
- Analyze confusion matrices
- Study theoretical concepts of algorithms

---

# 2. Objectives

The main objectives of the project are:

- To provide an interactive GUI for machine learning algorithms
- To simplify model experimentation
- To visualize machine learning performance graphically
- To help users understand algorithm concepts and formulas
- To demonstrate practical implementation of machine learning models

---

# 3. Technologies Used

# Frontend Technologies

| Technology | Purpose |
|---|---|
| React | User Interface Development |
| Vite | Frontend Build Tool |
| Recharts | Data Visualization |
| React Icons | UI Icons |
| CSS | Styling |

---

# Backend Technologies

| Technology | Purpose |
|---|---|
| FastAPI | Backend API |
| Uvicorn | ASGI Server |
| Python | Backend Programming |

---

# Machine Learning Libraries

| Library | Purpose |
|---|---|
| Scikit-learn | ML Algorithms |
| NumPy | Numerical Operations |
| Pandas | Dataset Handling |

---

# 4. System Architecture

```plaintext
Frontend (React)
        ↓
API Requests
        ↓
Backend (FastAPI)
        ↓
Machine Learning Service
        ↓
Scikit-Learn Models
        ↓
Results Returned to Frontend
```

---

# 5. Supported Machine Learning Algorithms

# 5.1 Linear Regression

## Type
Regression Algorithm

## Purpose
Predicts continuous numerical values using a linear relationship.

## Formula

```plaintext
y = β₀ + β₁x
```

## Applications
- House price prediction
- Sales forecasting
- Stock trend analysis

## Parameters Used
- fit_intercept

---

# 5.2 Logistic Regression

## Type
Classification Algorithm

## Purpose
Predicts probability for binary classification problems.

## Formula

```plaintext
σ(z) = 1 / (1 + e⁻ᶻ)
```

## Applications
- Spam detection
- Disease prediction
- Fraud detection

## Parameters Used
- C
- solver

---

# 5.3 K-Nearest Neighbors (KNN)

## Type
Classification Algorithm

## Purpose
Classifies samples based on nearest neighboring data points.

## Formula

```plaintext
d(x,y) = √Σ(xᵢ - yᵢ)²
```

## Applications
- Recommendation systems
- Pattern recognition
- Image classification

## Parameters Used
- n_neighbors
- metric

---

# 5.4 Decision Tree

## Type
Classification Algorithm

## Purpose
Creates rule-based tree structures for classification.

## Formula

```plaintext
H(S) = -Σ p log₂ p
```

## Applications
- Customer segmentation
- Risk analysis
- Medical diagnosis

## Parameters Used
- criterion
- max_depth

---

# 5.5 Support Vector Machine (SVM)

## Type
Classification Algorithm

## Purpose
Finds the optimal hyperplane separating classes.

## Formula

```plaintext
w · x + b = 0
```

## Applications
- Face recognition
- Text classification
- Bioinformatics

## Parameters Used
- kernel
- gamma
- C

---

# 5.6 Naive Bayes

## Type
Classification Algorithm

## Purpose
Uses probability theory for classification.

## Formula

```plaintext
P(A|B) = P(B|A)P(A) / P(B)
```

## Applications
- Spam filtering
- Sentiment analysis
- Text classification

## Parameters Used
- var_smoothing

---

# 6. Datasets Used

| Dataset | Type | Description |
|---|---|---|
| Iris | Classification | Flower classification dataset |
| Wine | Classification | Wine quality classification |
| Breast Cancer | Classification | Cancer diagnosis dataset |
| Diabetes | Regression | Diabetes progression prediction |
| California Housing | Regression | House price prediction |

---

# 7. GUI Features

# 7.1 Dashboard Interface

The application provides a modern enterprise-style dashboard interface with:
- Sidebar navigation
- Responsive layout
- Analytics panel
- Interactive charts

---

# 7.2 Dataset Selection

Users can select different built-in datasets from dropdown menus.

---

# 7.3 Algorithm Selection

Users can choose among multiple machine learning algorithms.

---

# 7.4 Hyperparameter Tuning

Each algorithm supports different hyperparameters through dynamic input fields.

Examples:
- KNN → n_neighbors
- SVM → kernel, gamma
- Decision Tree → criterion, max_depth

---

# 7.5 Result Visualization

The dashboard displays:
- Accuracy scores
- Performance metrics
- Confusion matrix
- Pie charts
- Bar charts
- Area charts

---

# 7.6 Study Section

The application includes a dedicated study section containing:
- Algorithm theory
- Formulas
- Advantages and disadvantages
- Applications
- Visual diagrams

---

# 8. Workflow of the Application

# Step 1
User selects dataset.

# Step 2
User selects algorithm.

# Step 3
User configures hyperparameters.

# Step 4
Frontend sends request to backend API.

# Step 5
Backend trains selected model.

# Step 6
Evaluation metrics are generated.

# Step 7
Results are visualized on frontend.

---

# 9. API Documentation

# Endpoint

```plaintext
POST /api/train
```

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

# Response Example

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

# 10. Charts and Visualizations

# Bar Chart
Displays performance metrics comparison.

# Pie Chart
Shows metric distribution.

# Area Chart
Displays performance trends.

# Confusion Matrix
Displays classification performance.

---

# 11. Project Structure

```plaintext
ml-gui-app/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── ml_service/
│   ├── requirements.txt
│   └── run.py
│
├── datasets/
│
└── README.md
```

---

# 12. Installation Guide

# Backend Setup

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

# Frontend Setup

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

# 13. Advantages of the Project

- User-friendly GUI
- Interactive machine learning experimentation
- Real-time visualization
- Educational support
- Hyperparameter tuning
- Industry-level dashboard design

---

# 14. Limitations

- Only built-in datasets supported currently
- Limited advanced ML algorithms
- No real-time cloud deployment

---

# 15. Future Enhancements

- CSV dataset upload
- Model comparison
- Decision boundary visualization
- Deep learning integration
- Dark mode
- Export reports

---

# 16. Conclusion

The Machine Learning Visualizer Dashboard successfully integrates machine learning algorithms with modern web technologies to create an interactive educational and analytical platform.

The project demonstrates:
- Machine learning implementation
- API integration
- Interactive frontend development
- Data visualization
- User-centered GUI design

The dashboard provides both practical experimentation and theoretical understanding of machine learning concepts.

---

# 17. Group Members

| Name | Roll Number |
|---|---|
| Prateek Singh | 23124076 |
| Nivrutti Shelar | 23124070 |
| Saurabh Yadav | 23124098 |
| Ramanshu Mishra | 23124081 |
