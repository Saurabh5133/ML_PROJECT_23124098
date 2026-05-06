// import Charts from "./Charts";
// import DatasetGraph from "./DatasetGraph";
// import ConfusionMatrix from "./ConfusionMatrix";

// function Results({ result }) {
//   if (!result) return null;

//   return (
//     <div style={styles.container}>
//       <h2>Results</h2>

//       <div style={styles.card}>
//         {Object.entries(result).map(([key, value]) => (
//           <p key={key}>
//             <strong>{key}:</strong> {value}
//           </p>
//         ))}
//       </div>

//       <Charts result={result} />
//       <DatasetGraph />
//       <ConfusionMatrix result={result} />
//     </div>
//   );
// }

// const styles = {
//   container: {
//     marginTop: "30px",
//     maxWidth: "600px",
//     marginInline: "auto",
//   },
//   card: {
//     background: "#fff",
//     padding: "15px",
//     borderRadius: "8px",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//   },
// };

// export default Results;









import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from "recharts";

function Results({ result }) {
  if (!result) return null;

  /* ---------- METRIC DATA ---------- */

  const metricsData = Object.entries(result)
    .filter(
      ([key]) =>
        key !== "model" &&
        key !== "confusion_matrix"
    )
    .map(([key, value]) => ({
      name: key.replace("_", " "),
      value: Number(value),
    }));

  const COLORS = [
    "#4f46e5",
    "#06b6d4",
    "#22c55e",
    "#f59e0b",
  ];

  return (
    <div style={styles.container}>
      {/* MODEL HEADER */}
      <div style={styles.headerCard}>
        <div>
          <h2 style={styles.modelTitle}>
            {result.model}
          </h2>

          <p style={styles.subtitle}>
            Machine Learning Performance Analysis
          </p>
        </div>

        <div style={styles.badge}>
          Active Model
        </div>
      </div>

      {/* METRICS CARDS */}
      <div style={styles.metricsGrid}>
        {metricsData.map((metric, index) => (
          <div key={index} style={styles.metricCard}>
            <p style={styles.metricLabel}>
              {metric.name.toUpperCase()}
            </p>

            <h2 style={styles.metricValue}>
              {metric.value.toFixed(4)}
            </h2>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div style={styles.chartsGrid}>
        {/* BAR CHART */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>
            Performance Metrics
          </h3>

          <div style={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metricsData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="value"
                  radius={[8, 8, 0, 0]}
                  fill="#4f46e5"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>
            Metrics Distribution
          </h3>

          <div style={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={metricsData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {metricsData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[index % COLORS.length]
                      }
                    />
                  ))}
                </Pie>

                <Tooltip />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AREA CHART */}
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>
          Trend Visualization
        </h3>

        <div style={styles.largeChartWrapper}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={metricsData}>
              <defs>
                <linearGradient
                  id="colorMetric"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#4f46e5"
                    stopOpacity={0.8}
                  />

                  <stop
                    offset="95%"
                    stopColor="#4f46e5"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="value"
                stroke="#4f46e5"
                fillOpacity={1}
                fill="url(#colorMetric)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CONFUSION MATRIX */}
      {result.confusion_matrix && (
        <div style={styles.confusionCard}>
          <h3 style={styles.chartTitle}>
            Confusion Matrix
          </h3>

          <p style={styles.matrixSubtitle}>
            Predicted vs Actual Classification
          </p>

          <div style={styles.matrixWrapper}>
            <table style={styles.table}>
              <tbody>
                {result.confusion_matrix.map(
                  (row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, colIndex) => (
                        <td
                          key={colIndex}
                          style={{
                            ...styles.cell,

                            background:
                              rowIndex === colIndex
                                ? "#dcfce7"
                                : "#fee2e2",
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>

          <div style={styles.matrixLegend}>
            <div style={styles.legendItem}>
              <span
                style={{
                  ...styles.legendColor,
                  background: "#dcfce7",
                }}
              ></span>

              Correct Predictions
            </div>

            <div style={styles.legendItem}>
              <span
                style={{
                  ...styles.legendColor,
                  background: "#fee2e2",
                }}
              ></span>

              Incorrect Predictions
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  headerCard: {
    background:
      "linear-gradient(135deg, #4f46e5, #3b82f6)",

    borderRadius: "18px",

    padding: "28px",

    color: "white",

    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    boxShadow:
      "0 10px 30px rgba(79,70,229,0.25)",
  },

  modelTitle: {
    fontSize: "30px",
    marginBottom: "8px",
  },

  subtitle: {
    opacity: 0.9,
  },

  badge: {
    background: "rgba(255,255,255,0.2)",
    padding: "10px 16px",
    borderRadius: "999px",
    fontWeight: "600",
  },

  metricsGrid: {
    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit, minmax(180px, 1fr))",

    gap: "18px",
  },

  metricCard: {
    background: "white",

    borderRadius: "18px",

    padding: "22px",

    boxShadow:
      "0 8px 24px rgba(0,0,0,0.06)",

    border: "1px solid #e2e8f0",
  },

  metricLabel: {
    color: "#64748b",
    marginBottom: "10px",
    fontSize: "13px",
    fontWeight: "600",
  },

  metricValue: {
    fontSize: "30px",
    color: "#0f172a",
  },

  chartsGrid: {
    display: "grid",

    gridTemplateColumns: "1fr 1fr",

    gap: "22px",
  },

  chartCard: {
    background: "white",

    borderRadius: "20px",

    padding: "24px",

    border: "1px solid #e2e8f0",

    boxShadow:
      "0 8px 24px rgba(0,0,0,0.05)",
  },

  chartTitle: {
    marginBottom: "20px",
    color: "#0f172a",
  },

  chartWrapper: {
    width: "100%",
    height: "320px",
  },

  largeChartWrapper: {
    width: "100%",
    height: "380px",
  },

  confusionCard: {
    background: "white",

    borderRadius: "20px",

    padding: "24px",

    border: "1px solid #e2e8f0",

    boxShadow:
      "0 8px 24px rgba(0,0,0,0.05)",
  },

  matrixSubtitle: {
    color: "#64748b",
    marginBottom: "20px",
  },

  matrixWrapper: {
    overflowX: "auto",
  },

  table: {
    borderCollapse: "separate",

    borderSpacing: "12px",

    margin: "auto",
  },

  cell: {
    width: "90px",

    height: "90px",

    textAlign: "center",

    verticalAlign: "middle",

    borderRadius: "14px",

    fontWeight: "700",

    fontSize: "22px",

    color: "#0f172a",
  },

  matrixLegend: {
    display: "flex",

    justifyContent: "center",

    gap: "30px",

    marginTop: "20px",
  },

  legendItem: {
    display: "flex",

    alignItems: "center",

    gap: "10px",

    color: "#475569",
  },

  legendColor: {
    width: "18px",
    height: "18px",
    borderRadius: "4px",
  },
};

export default Results;