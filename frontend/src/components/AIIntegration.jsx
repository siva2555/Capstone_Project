import React, { useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";

export default function AIIntegration() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  // 📝 Submit prompt to AI backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/ai", { prompt });
      setResponse(res.data.text);
    } catch (err) {
      setResponse("Error fetching AI response.");
    }
    setLoading(false);
  };

  // 📄 Download AI response as PDF using jsPDF
  const handleDownload = () => {
    if (!response) return;

    const doc = new jsPDF();

    // Split text by lines to preserve formatting
    const lines = doc.splitTextToSize(response, 180); // width 180
    doc.text(lines, 10, 10);

    doc.save("ai_response.pdf");
  };

  return (
    <div className="ai-container" style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>🤖 AI Assistant</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your question..."
          rows="4"
          style={{ width: "100%", padding: "10px", fontSize: "16px" }}
        />
        <button type="submit" disabled={loading} style={{ marginTop: "10px" }}>
          {loading ? "Thinking..." : "Ask AI"}
        </button>
      </form>

      {response && (
        <div
          className="response-box"
          style={{
            marginTop: "20px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <h3>AI Response:</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{response}</p>
          <button onClick={handleDownload} style={{ marginTop: "10px" }}>
            📄 Download PDF
          </button>
        </div>
      )}
    </div>
  );
}
