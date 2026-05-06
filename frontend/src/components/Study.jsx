import { useState } from "react";

import {
  FaChartLine,
  FaProjectDiagram,
  FaTree,
  FaBrain,
  FaDatabase,
} from "react-icons/fa";

const algorithms = [
  {
    id: 1,
    title: "Linear Regression",

    icon: <FaChartLine />,

    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/3a/Linear_regression.svg",

    theory:
      "Linear Regression predicts continuous numerical values using a straight-line relationship between variables.",

    applications: [
      "House price prediction",
      "Sales forecasting",
      "Stock trend analysis",
    ],

    advantages: [
      "Simple and fast",
      "Easy to interpret",
      "Works well for linear relationships",
    ],

    disadvantages: [
      "Sensitive to outliers",
      "Cannot model complex patterns",
    ],

    formula: "y = β₀ + β₁x",
  },

  {
    id: 2,
    title: "Logistic Regression",

    icon: <FaProjectDiagram />,

    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/6d/Exam_pass_logistic_curve.jpeg",

    theory:
      "Logistic Regression is a classification algorithm that predicts probabilities using the sigmoid function.",

    applications: [
      "Spam detection",
      "Disease prediction",
      "Fraud detection",
    ],

    advantages: [
      "Fast and efficient",
      "Works well for binary classification",
    ],

    disadvantages: [
      "Cannot model highly complex relationships",
    ],

    formula: "σ(z) = 1 / (1 + e⁻ᶻ)",
  },

  {
    id: 3,
    title: "K-Nearest Neighbors (KNN)",

    icon: <FaDatabase />,

    image:
      "https://upload.wikimedia.org/wikipedia/commons/e/e7/KnnClassification.svg",

    theory:
      "KNN classifies data points based on the majority class among nearest neighbors.",

    applications: [
      "Recommendation systems",
      "Image classification",
      "Pattern recognition",
    ],

    advantages: [
      "Simple to implement",
      "No training phase",
    ],

    disadvantages: [
      "Slow for large datasets",
      "Sensitive to noisy data",
    ],

    formula: "d(x,y) = √Σ(xᵢ - yᵢ)²",
  },

  {
    id: 4,
    title: "Decision Tree",

    icon: <FaTree />,

    image:
      "https://upload.wikimedia.org/wikipedia/commons/f/f3/CART_tree_titanic_survivors.png",

    theory:
      "Decision Trees split data into branches using rules and conditions.",

    applications: [
      "Customer segmentation",
      "Medical diagnosis",
      "Risk analysis",
    ],

    advantages: [
      "Easy visualization",
      "Easy interpretation",
    ],

    disadvantages: [
      "Can overfit",
      "Unstable with noisy data",
    ],

    formula: "H(S) = -Σ p log₂ p",
  },

  {
    id: 5,
    title: "Support Vector Machine (SVM)",

    icon: <FaBrain />,

    image:
      "https://upload.wikimedia.org/wikipedia/commons/7/72/SVM_margin.png",

    theory:
      "SVM finds the optimal hyperplane that separates different classes.",

    applications: [
      "Face recognition",
      "Text classification",
      "Bioinformatics",
    ],

    advantages: [
      "Works well in high dimensions",
      "Effective with clear margins",
    ],

    disadvantages: [
      "Slow for large datasets",
      "Kernel tuning required",
    ],

    formula: "w · x + b = 0",
  },

  {
    id: 6,
    title: "Naive Bayes",

    icon: <FaDatabase />,

    image:
      "https://upload.wikimedia.org/wikipedia/commons/2/2a/Bayes_theorem_visualization.svg",

    theory:
      "Naive Bayes is a probabilistic classifier based on Bayes theorem assuming feature independence.",

    applications: [
      "Spam filtering",
      "Sentiment analysis",
      "Document classification",
    ],

    advantages: [
      "Very fast",
      "Works well on text data",
    ],

    disadvantages: [
      "Assumes independence",
      "Less accurate for complex relationships",
    ],

    formula: "P(A|B) = P(B|A)P(A) / P(B)",
  },
];

function Study({ goBack }) {
  const [selected, setSelected] = useState(algorithms[0]);

  return (
    <div style={styles.page}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>ML Theory</h2>

        <button style={styles.backBtn} onClick={goBack}>
          ← Back
        </button>

        {algorithms.map((algo) => (
          <button
            key={algo.id}
            onClick={() => setSelected(algo)}
            style={{
              ...styles.menuBtn,

              background:
                selected.id === algo.id
                  ? "linear-gradient(135deg, #4f46e5, #3b82f6)"
                  : "transparent",

              color:
                selected.id === algo.id
                  ? "white"
                  : "#cbd5e1",
            }}
          >
            <span style={{ marginRight: "10px" }}>
              {algo.icon}
            </span>

            {algo.title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={styles.content}>
        {/* Hero Section */}
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>
            {selected.title}
          </h1>

          <p style={styles.heroText}>
            {selected.theory}
          </p>
        </div>

        {/* Image */}
        <div style={styles.card}>
          <img
            src={selected.image}
            alt={selected.title}
            style={styles.image}
          />
        </div>

        {/* Formula + Applications */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <h2>Formula</h2>

            <div style={styles.formulaBox}>
              <p style={styles.formulaText}>
                {selected.formula}
              </p>
            </div>
          </div>

          <div style={styles.card}>
            <h2>Applications</h2>

            <ul style={styles.list}>
              {selected.applications.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Advantages + Disadvantages */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <h2>Advantages</h2>

            <ul style={styles.list}>
              {selected.advantages.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={styles.card}>
            <h2>Disadvantages</h2>

            <ul style={styles.list}>
              {selected.disadvantages.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "Poppins, sans-serif",
  },

  sidebar: {
    width: "280px",
    background: "#0f172a",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  logo: {
    color: "white",
    textAlign: "center",
    marginBottom: "15px",
    fontSize: "28px",
  },

  backBtn: {
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#334155",
    color: "white",
    cursor: "pointer",
    marginBottom: "10px",
    fontWeight: "600",
  },

  menuBtn: {
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    textAlign: "left",
    fontWeight: "500",
    fontSize: "15px",
    transition: "0.3s",
  },

  content: {
    flex: 1,
    padding: "30px",
    overflowY: "auto",
  },

  hero: {
    background:
      "linear-gradient(135deg, #4f46e5, #3b82f6)",

    color: "white",

    padding: "35px",

    borderRadius: "18px",

    marginBottom: "25px",

    boxShadow:
      "0 10px 25px rgba(79,70,229,0.3)",
  },

  heroTitle: {
    fontSize: "36px",
    marginBottom: "10px",
  },

  heroText: {
    fontSize: "17px",
    lineHeight: "1.7",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    background: "white",

    borderRadius: "18px",

    padding: "25px",

    boxShadow:
      "0 8px 24px rgba(0,0,0,0.08)",

    border: "1px solid #e2e8f0",
  },

  image: {
    width: "100%",
    maxHeight: "350px",
    objectFit: "contain",
    borderRadius: "14px",
  },

  formulaBox: {
    background: "#eef2ff",

    padding: "20px",

    borderRadius: "12px",

    marginTop: "15px",
  },

  formulaText: {
    fontSize: "26px",
    fontWeight: "700",
    textAlign: "center",
    color: "#4338ca",
  },

  list: {
    marginTop: "15px",
    lineHeight: "2",
    paddingLeft: "20px",
  },
};

export default Study;