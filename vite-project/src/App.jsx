import { useState } from "react";
import axios from "axios";
function App() {
  const [selectedMill, setSelectedMill] = useState("");
  const [selectedIssue, setSelectedIssue] = useState("");
const [heatNumber, setHeatNumber] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
const [analysis, setAnalysis] = useState(null);
  const mills = ["LMMM", "WRM1", "MMSM", "SBM", "WRM2", "STM"];

  const categories = [
    "⚙️ Production Related",
    "📦 Bundling Related",
    "🔍 Quality Related",
    "🚚 Shipping Related",
  ];

  const issues = {
    "⚙️ Production Related": [
      "📉 Stock Problem",
      "🔥 Heat Not Available",
      "⏳ Production Delay",
    ],
    "📦 Bundling Related": [
      "📦 Bundle Not Found",
      "📋 Available Bundles",
      "⚠️ Bundling Delay",
    ],
    "🔍 Quality Related": [
      "🔍 Surface Defect",
      "📏 Dimension Issue",
      "⚠️ Quality Hold",
    ],
    "🚚 Shipping Related": [
      "🚚 Dispatch Delay",
      "📦 Shipment Pending",
      "⚠️ Loading Issue",
    ],
  };
const handleAnalyze = async () => {
  console.log("Analyze button clicked");

  try {
    const response = await axios.post(
      "https://ppqm-backend.onrender.com/api/analyze",
      {
        issue: "Production Delay",
        heatNumber,
      }
    );

    console.log(response.data);
    setAnalysis(response.data);
  } catch (error) {
  console.error("API Error:", error);

  if (error.response) {
    console.log("Response:", error.response.data);
  }

  alert("Analysis failed!");
}
};
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg,#e3f2fd,#f5f7fa)",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
          width: "800px",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#0d47a1" }}>
          🤖 PPQM Assistant
        </h1>

        <p style={{ marginBottom: "30px" }}>
          Welcome to PPQM Problem Identification System
        </p>

        {/* STEP 1 */}
        {!selectedMill && (
          <>
            <h2>Select Mill</h2>

            {mills.map((mill) => (
              <button
                key={mill}
                onClick={() => setSelectedMill(mill)}
                style={{
                  margin: "10px",
                  padding: "15px 25px",
                  borderRadius: "12px",
                  border: "none",
                  background:
                    "linear-gradient(135deg,#1976d2,#42a5f5)",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                🏭 {mill}
              </button>
            ))}
          </>
        )}

        {/* STEP 2 */}
        {selectedMill && !selectedCategory && (
          <>
            <h2>🏭 {selectedMill}</h2>

            <h3>Select Category</h3>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                style={{
                  display: "block",
                  width: "300px",
                  margin: "10px auto",
                  padding: "15px",
                  borderRadius: "12px",
                  border: "none",
                  background:
                    "linear-gradient(135deg,#43a047,#66bb6a)",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                {category}
              </button>
            ))}

            <button
              onClick={() => setSelectedMill("")}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
              }}
            >
              🔙 Back
            </button>
          </>
        )}

        {/* STEP 3 */}
        {selectedCategory && (
          <>
            <h2>{selectedMill}</h2>

            <h3>{selectedCategory}</h3>

            {issues[selectedCategory].map((issue) => (
              <button
                key={issue}
                onClick={() => setSelectedIssue(issue)}
                style={{
                  display: "block",
                  width: "350px",
                  margin: "10px auto",
                  padding: "15px",
                  borderRadius: "12px",
                  border: "none",
                  background:
                    "linear-gradient(135deg,#ff9800,#ffb74d)",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                {issue}
              </button>
            ))}
{selectedIssue && (
  <>
    <h3 style={{ marginTop: "25px" }}>
      Selected Issue
    </h3>

    <p
      style={{
        color: "#ff6f00",
        fontWeight: "bold",
        fontSize: "18px",
      }}
    >
      {selectedIssue}
    </p>

    <input
      type="text"
      placeholder="Enter Heat Number"
      value={heatNumber}
      onChange={(e) => setHeatNumber(e.target.value)}
      style={{
        width: "300px",
        padding: "12px",
        marginTop: "15px",
        borderRadius: "10px",
        border: "1px solid #ccc",
      }}
    />

    <br />

    <button
        onClick={handleAnalyze}
        style={{
        marginTop: "20px",
        padding: "12px 25px",
        border: "none",
        borderRadius: "10px",
        background: "#0d47a1",
        color: "white",
        cursor: "pointer",
      }}
    >
      🔍 Analyze
    </button>
    {analysis && (
  <div
    style={{
      marginTop: "20px",
      padding: "20px",
      borderRadius: "12px",
      background: "#f5f5f5",
      textAlign: "left",
    }}
  >
    <h3>📊 Analysis Result</h3>

    <p><b>Heat Number:</b> {analysis.heatNumber}</p>

    <p><b>Issue:</b> {analysis.issue}</p>

    <p><b>Severity:</b> {analysis.severity}</p>

    <p><b>Root Cause:</b> {analysis.rootCause}</p>

    <p><b>Recommendation:</b> {analysis.recommendation}</p>
  </div>
)}
  </>
)}
            <button
              onClick={() => {
                setSelectedIssue("");
                setSelectedCategory("");
              }}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
              }}
            >
              🔙 Back
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;