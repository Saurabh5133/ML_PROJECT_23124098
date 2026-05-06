# Machine Learning Visualizer Dashboard

A modern enterprise-level Machine Learning Dashboard built using **React**, **FastAPI**, and **Scikit-Learn**.  
The project provides interactive visualization, hyperparameter tuning, dataset analysis, confusion matrix visualization, and detailed theory explanations of machine learning algorithms.

---

# Features

## Interactive Machine Learning Dashboard
- Train ML models directly from GUI
- Dynamic hyperparameter tuning
- Dataset selection
- Real-time analytics visualization

---

# Supported Algorithms

## Regression Algorithms
- Linear Regression

## Classification Algorithms
- Logistic Regression
- K-Nearest Neighbors (KNN)
- Decision Tree
- Support Vector Machine (SVM)
- Naive Bayes

---

# Datasets Used

| Dataset | Type |
|---|---|
| Iris | Classification |
| Wine | Classification |
| Breast Cancer | Classification |
| Diabetes | Regression |
| California Housing | Regression |

---

# Advanced Features

## Visualization
- Performance Bar Charts
- Pie Charts
- Area Charts
- Confusion Matrix
- Dataset Visualization

## Hyperparameter Tuning
Different algorithms support different hyperparameters:

### KNN
- n_neighbors
- metric

### Decision Tree
- criterion
- max_depth

### SVM
- kernel
- gamma
- C

### Logistic Regression
- solver
- C

### Naive Bayes
- var_smoothing

---

# Study Section

The application includes a complete interactive study module containing:

- Theory of algorithms
- Formula explanations
- Applications
- Advantages & disadvantages
- Visual diagrams
- Interactive algorithm selection

---

# Tech Stack

## Frontend
- React
- Vite
- Recharts
- React Icons

## Backend
- FastAPI
- Uvicorn

## Machine Learning
- Scikit-learn
- Pandas
- NumPy

---

# Project Structure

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

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

---

# Backend Setup

## Move to backend directory

```bash
cd backend
```

## Install dependencies

```bash
pip install -r requirements.txt
```

## Run backend server

```bash
python run.py
```

Backend runs on:

```plaintext
http://127.0.0.1:8000
```

---

# Frontend Setup

## Move to frontend directory

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Install additional libraries

```bash
npm install recharts react-icons axios
```

## Run frontend

```bash
npm run dev
```

Frontend runs on:

```plaintext
http://localhost:5173
```

---

# API Example

## POST Request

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

# Screens Included

- Dashboard
- Analytics Panel
- Charts Visualization
- Confusion Matrix
- Study Section

---

# Evaluation Criteria Covered

## GUI Quality
- Enterprise dashboard design
- Responsive layout
- Interactive components

## Parameter Adjustability
- Algorithm-specific hyperparameters
- Dynamic parameter forms

## Graphical Representation
- Multiple chart types
- Confusion matrix visualization
- Performance analytics

## Enhancements
- Interactive study section
- Theory explanations
- Visual learning support

## Documentation
- Complete README
- Structured project architecture
- Installation guide

---

# Future Improvements

- CSV dataset upload
- Decision boundary visualization
- Model comparison
- Feature importance graphs
- Dark mode support

---

# Group Members

| Name | Roll Number |
|---|---|
| Prateek Singh | 23124076 |
| Nivrutti Shelar | 23124070 |
| Saurabh Yadav | 23124098 |
| Ramanshu Mishra | 23124081 |

---

# Conclusion

This project demonstrates the integration of Machine Learning, Data Visualization, and Modern Web Development into a single interactive platform for learning and experimentation.