import React from "react";

export default function Home() {
  // Example image URLs
  const imageUrls = [
    "https://u-static.haozhaopian.net/uid_823b9af4dfee4b0db45c20ff3687e9d1/texttoimage/321cd2f16fe34c40a224b9353da26003.jpg@800w_800h_1l.src",
    "https://u-static.haozhaopian.net/uid_823b9af4dfee4b0db45c20ff3687e9d1/texttoimage/f0f3078611a24e4eae437f17e384ef7f.jpg@800w_800h_1l.src",
    "https://u-static.haozhaopian.net/uid_823b9af4dfee4b0db45c20ff3687e9d1/texttoimage/ff17dce2e61c46b99ec0edb30f4a049b.jpg@800w_800h_1l.src",
    "https://u-static.haozhaopian.net/uid_a2bcc0b32c8943a3bf65d174fcb257da/texttoimage/b05888bac07d47ea88835a44db714736.jpg@800w_800h_1l.src",
    "https://u-static.haozhaopian.net/uid_a2bcc0b32c8943a3bf65d174fcb257da/texttoimage/e2b820f68d134492bf81ac73cf90f124.jpg@800w_800h_1l.src",
  ];

  return (
    <div className="page-container">
      <h1>ESP32 IoT Sensor Dashboard</h1>
      <p>
        This dashboard demonstrates an IoT setup using the ESP32-CAM. It can
        capture images, collect sensor data, and send it to a backend server.
        Images are uploaded to Google Drive, and notes can be added for each
        session.
      </p>

      <h2>Step by Step processed Images</h2>
      <div className="image-grid">
        {imageUrls.map((url, index) => (
          <img
            key={index}
            src={url}
            alt={`Example ${index + 1}`}
            className="example-image"
          />
        ))}
      </div>
    </div>
  );
}
