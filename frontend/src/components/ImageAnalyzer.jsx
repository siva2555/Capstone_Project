import React, { useEffect, useState } from "react";

export default function ImageAnalyzer() {
  const [images, setImages] = useState([]);
  const [summaries, setSummaries] = useState({});
  const [loadingId, setLoadingId] = useState(null);

  // Fetch images from backend
  useEffect(() => {
    fetch("http://localhost:5000/images")
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch((err) => console.error("Error fetching images:", err));
  }, []);

  // Handle image click → analyze
  const handleAnalyze = async (imageId) => {
    setLoadingId(imageId);

    try {
      const res = await fetch("http://localhost:5000/api/analyze-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ imageId }),
      });

      const data = await res.json();

      setSummaries((prev) => ({
        ...prev,
        [imageId]: data.summary,
      }));
    } catch (err) {
      console.error("Error analyzing image:", err);
    }

    setLoadingId(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📸 Image Analyzer</h2>

      {images.length === 0 ? (
        <p>Loading images...</p>
      ) : (
        images.map((group) => (
          <div key={group.date} style={{ marginBottom: "20px" }}>
            <h3>📅 {group.date}</h3>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
              {group.images.map((img) => (
                <div key={img.id} style={{ width: "180px" }}>
                  {/* Image */}
                  <img
                    src={`http://localhost:5000${img.url}`}
                    alt={img.name}
                    width="100%"
                    style={{
                      cursor: "pointer",
                      border: "2px solid #ccc",
                      borderRadius: "8px",
                    }}
                    onClick={() => handleAnalyze(img.id)}
                  />

                  {/* Name */}
                  <p style={{ fontSize: "14px" }}>{img.name}</p>

                  {/* Loading */}
                  {loadingId === img.id && (
                    <p style={{ color: "blue" }}>⏳ Analyzing...</p>
                  )}

                  {/* Summary */}
                  {summaries[img.id] && (
                    <div
                      style={{
                        marginTop: "10px",
                        padding: "10px",
                        background: "#f1f1f1",
                        borderRadius: "8px",
                        fontSize: "13px",
                      }}
                    >
                      <strong>📝 Summary:</strong>
                      <p>{summaries[img.id]}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
