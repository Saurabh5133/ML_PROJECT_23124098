// // import { useState } from "react";
// // import DatasetSelector from "./components/DatasetSelector";
// // import AlgorithmSelector from "./components/AlgorithmSelector";
// // import ParameterPanel from "./components/ParameterPanel";
// // import Results from "./components/Results";
// // import Study from "./components/Study";
// // import { trainModel } from "./services/api";

// // function App() {
// //   const [dataset, setDataset] = useState("iris");
// //   const [algorithm, setAlgorithm] = useState("knn");
// //   const [params, setParams] = useState({});
// //   const [result, setResult] = useState(null);
// //   const [page, setPage] = useState("home");

// //   const handleTrain = async () => {
// //     const res = await trainModel({ dataset, algorithm, params });
// //     setResult(res.data);
// //   };

// //   if (page === "study") return <Study goBack={() => setPage("home")} />;

// //   return (
// //     <div style={styles.layout}>
      
// //       {/* Sidebar */}
// //       <div style={styles.sidebar}>
// //         <h2 style={{ color: "white" }}>ML Dashboard</h2>

// //         <button onClick={() => setPage("home")} style={styles.navBtn}>
// //           Home
// //         </button>

// //         <button onClick={() => setPage("study")} style={styles.navBtn}>
// //           Study
// //         </button>
// //       </div>

// //       {/* Main Content */}
// //       <div style={styles.main}>
// //         <h1 style={styles.header}>Machine Learning Visualizer</h1>

// //         <div style={styles.grid}>
          
// //           {/* Config */}
// //           <div className="card">
// //             <h3>Configuration</h3>

// //             <DatasetSelector value={dataset} onChange={setDataset} />
// //             <AlgorithmSelector value={algorithm} onChange={setAlgorithm} />
// //             <ParameterPanel
// //               algorithm={algorithm}
// //               params={params}
// //               setParams={setParams}
// //             />

// //             <button style={styles.trainBtn} onClick={handleTrain}>
// //               Train Model
// //             </button>
// //           </div>

// //           {/* Results */}
// //           <div className="card">
// //             <h3>Results</h3>
// //             <Results result={result} />
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   layout: {
// //     display: "flex",
// //     height: "100vh",
// //   },
// //   sidebar: {
// //     width: "220px",
// //     background: "#1e293b",
// //     padding: "20px",
// //     display: "flex",
// //     flexDirection: "column",
// //     gap: "10px",
// //   },
// //   navBtn: {
// //     background: "#334155",
// //     color: "white",
// //     border: "none",
// //     padding: "10px",
// //     borderRadius: "6px",
// //     cursor: "pointer",
// //   },
// //   main: {
// //     flex: 1,
// //     padding: "30px",
// //   },
// //   header: {
// //     marginBottom: "20px",
// //   },
// //   grid: {
// //     display: "grid",
// //     gridTemplateColumns: "1fr 1fr",
// //     gap: "20px",
// //   },
// //   trainBtn: {
// //     marginTop: "15px",
// //     padding: "12px",
// //     background: "#6366f1",
// //     color: "white",
// //     border: "none",
// //     borderRadius: "6px",
// //     cursor: "pointer",
// //   },
// // };

// // export default App;















// import { useState } from "react";
// import DatasetSelector from "./components/DatasetSelector";
// import AlgorithmSelector from "./components/AlgorithmSelector";
// import ParameterPanel from "./components/ParameterPanel";
// import Results from "./components/Results";
// import Study from "./components/Study";
// import { trainModel } from "./services/api";

// function App() {
//   const [dataset, setDataset] = useState("iris");
//   const [algorithm, setAlgorithm] = useState("knn");
//   const [params, setParams] = useState({});
//   const [result, setResult] = useState(null);
//   const [page, setPage] = useState("home");

//   const handleTrain = async () => {
//     try {
//       const res = await trainModel({
//         dataset,
//         algorithm,
//         params,
//       });
//       setResult(res.data);
//     } catch (err) {
//       console.error(err);
//       alert("Backend error. Check server.");
//     }
//   };

//   if (page === "study") {
//     return <Study goBack={() => setPage("home")} />;
//   }

//   return (
//     <div style={styles.layout}>
      
//       {/* SIDEBAR */}
//       <div style={styles.sidebar}>
//         <h2 style={styles.logo}>ML Dashboard</h2>

//         <button
//           className="btn btn-secondary"
//           onClick={() => setPage("home")}
//         >
//           Home
//         </button>

//         <button
//           className="btn btn-secondary"
//           onClick={() => setPage("study")}
//         >
//           Study
//         </button>
//       </div>

//       {/* MAIN CONTENT */}
//       <div style={styles.main}>
//         <h1 style={styles.header}>Machine Learning Visualizer</h1>

//         <div style={styles.grid}>

//           {/* LEFT: CONFIGURATION */}
//           <div className="card">
//             <h3 style={styles.sectionTitle}>Configuration</h3>

//             <DatasetSelector value={dataset} onChange={setDataset} />
//             <AlgorithmSelector value={algorithm} onChange={setAlgorithm} />
//             <ParameterPanel
//               algorithm={algorithm}
//               params={params}
//               setParams={setParams}
//             />

//             <button
//               className="btn btn-primary"
//               style={{ marginTop: "15px", width: "100%" }}
//               onClick={handleTrain}
//             >
//               🚀 Train Model
//             </button>
//           </div>

//           {/* RIGHT: RESULTS */}
//           <div className="card">
//             <h3 style={styles.sectionTitle}>Results & Visualization</h3>

//             {result ? (
//               <Results result={result} />
//             ) : (
//               <div style={styles.placeholder}>
//                 <p>No results yet.</p>
//                 <p style={{ fontSize: "13px", color: "#64748b" }}>
//                   Select dataset & algorithm, then click Train.
//                 </p>
//               </div>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// /* ---------- STYLES ---------- */

// const styles = {
//   layout: {
//     display: "flex",
//     height: "100vh",
//   },

//   sidebar: {
//     width: "230px",
//     background: "#1e293b",
//     padding: "20px",
//     display: "flex",
//     flexDirection: "column",
//     gap: "12px",
//   },

//   logo: {
//     color: "white",
//     marginBottom: "20px",
//     textAlign: "center",
//   },

//   main: {
//     flex: 1,
//     padding: "30px",
//     overflowY: "auto",
//   },

//   header: {
//     fontSize: "28px",
//     fontWeight: "600",
//     marginBottom: "20px",
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: "20px",
//   },

//   sectionTitle: {
//     marginBottom: "10px",
//   },

//   placeholder: {
//     textAlign: "center",
//     padding: "40px",
//     color: "#94a3b8",
//   },
// };

// export default App;






import { useState } from "react";

import DatasetSelector from "./components/DatasetSelector";
import AlgorithmSelector from "./components/AlgorithmSelector";
import ParameterPanel from "./components/ParameterPanel";
import Results from "./components/Results";
import Study from "./components/Study";

import { trainModel } from "./services/api";

function App() {
  const [dataset, setDataset] = useState("iris");
  const [algorithm, setAlgorithm] = useState("knn");
  const [params, setParams] = useState({});
  const [result, setResult] = useState(null);
  const [page, setPage] = useState("home");
  const [loading, setLoading] = useState(false);

  const handleTrain = async () => {
    try {
      setLoading(true);

      const res = await trainModel({
        dataset,
        algorithm,
        params,
      });

      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Error while training model");
    } finally {
      setLoading(false);
    }
  };

  if (page === "study") {
    return <Study goBack={() => setPage("home")} />;
  }

  return (
    <div style={styles.app}>
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <div>
          <h2 style={styles.logo}>ML Studio</h2>

          <p style={styles.sidebarText}>
            Machine Learning Visualization Dashboard
          </p>
        </div>

        <div style={styles.navContainer}>
          <button
            style={styles.navButton}
            onClick={() => setPage("home")}
          >
            Dashboard
          </button>

          <button
            style={styles.navButton}
            onClick={() => setPage("study")}
          >
            Study Algorithms
          </button>
        </div>

        <div style={styles.sidebarFooter}>
          <p>Built with React + FastAPI</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.main}>
        {/* TOP HEADER */}
        <div style={styles.topBar}>
          <div>
            <h1 style={styles.pageTitle}>
              Machine Learning Dashboard
            </h1>

            <p style={styles.pageSubtitle}>
              Train, visualize and analyze ML algorithms
            </p>
          </div>

          <div style={styles.statusBox}>
            <span style={styles.statusDot}></span>
            Backend Connected
          </div>
        </div>

        {/* GRID */}
        <div style={styles.grid}>
          {/* LEFT PANEL */}
          <div style={styles.leftPanel}>
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h2>Model Configuration</h2>
              </div>

              <div style={styles.section}>
                <DatasetSelector
                  value={dataset}
                  onChange={setDataset}
                />
              </div>

              <div style={styles.section}>
                <AlgorithmSelector
                  value={algorithm}
                  onChange={setAlgorithm}
                />
              </div>

              <div style={styles.section}>
                <ParameterPanel
                  algorithm={algorithm}
                  params={params}
                  setParams={setParams}
                />
              </div>

              <button
                style={styles.trainButton}
                onClick={handleTrain}
                disabled={loading}
              >
                {loading ? "Training..." : "Train Model"}
              </button>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div style={styles.rightPanel}>
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h2>Analytics & Results</h2>
              </div>

              {!result ? (
                <div style={styles.emptyState}>
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/2103/2103633.png"
                    alt="analytics"
                    style={styles.emptyImage}
                  />

                  <h3>No Results Yet</h3>

                  <p>
                    Configure a dataset and algorithm, then
                    train the model to see visualizations.
                  </p>
                </div>
              ) : (
                <Results result={result} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "Poppins, sans-serif",
  },

  /* SIDEBAR */

  sidebar: {
    width: "270px",
    background: "#0f172a",
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    color: "white",
  },

  logo: {
    fontSize: "30px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  sidebarText: {
    color: "#94a3b8",
    lineHeight: "1.6",
    fontSize: "14px",
  },

  navContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    marginTop: "40px",
  },

  navButton: {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#1e293b",
    color: "white",
    fontSize: "15px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "0.3s",
  },

  sidebarFooter: {
    color: "#64748b",
    fontSize: "13px",
  },

  /* MAIN */

  main: {
    flex: 1,
    padding: "32px",
    overflowY: "auto",
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "28px",
  },

  pageTitle: {
    fontSize: "34px",
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: "6px",
  },

  pageSubtitle: {
    color: "#64748b",
    fontSize: "15px",
  },

  statusBox: {
    background: "white",
    padding: "12px 18px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    border: "1px solid #e2e8f0",
    fontWeight: "500",
  },

  statusDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: "#22c55e",
  },

  /* GRID */

  grid: {
    display: "grid",
    gridTemplateColumns: "380px 1fr",
    gap: "24px",
    alignItems: "start",
  },

  leftPanel: {
    width: "100%",
  },

  rightPanel: {
    width: "100%",
    minWidth: 0,
  },

  /* CARD */

  card: {
    background: "white",
    borderRadius: "20px",
    padding: "28px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
  },

  cardHeader: {
    marginBottom: "24px",
    borderBottom: "1px solid #e2e8f0",
    paddingBottom: "14px",
  },

  section: {
    marginBottom: "22px",
  },

  trainButton: {
    width: "100%",
    padding: "16px",
    border: "none",
    borderRadius: "14px",
    background:
      "linear-gradient(135deg, #4f46e5, #3b82f6)",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.3s",
    boxShadow:
      "0 10px 20px rgba(79,70,229,0.3)",
  },

  /* EMPTY STATE */

  emptyState: {
    textAlign: "center",
    padding: "50px 20px",
    color: "#64748b",
  },

  emptyImage: {
    width: "120px",
    marginBottom: "20px",
    opacity: 0.9,
  },
};

export default App;
