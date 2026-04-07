// backend/server.js
import express from "express";
import { google } from "googleapis";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import axios from "axios";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import { graphqlHTTP } from "express-graphql";
import schema from "./graphql/schema.js";

const app = express();
app.use(cors());
app.use(express.json()); // <-- must be here, before routes
app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    graphiql: true, // enable UI
  }),
);
// Path to your service account JSON
const KEYFILEPATH = path.join(__dirname, "../service-account.json");
const SCOPES = ["https://www.googleapis.com/auth/drive.readonly"];

if (!fs.existsSync(KEYFILEPATH)) {
  console.error("Missing service account file at:", KEYFILEPATH);
  process.exit(1);
}

const auth = new google.auth.GoogleAuth({
  keyFile: KEYFILEPATH,
  scopes: SCOPES,
});

const drive = google.drive({ version: "v3", auth });

// ------------------------------
// Helper: List images grouped by date folder
// ------------------------------
async function listImagesByDate(folderId) {
  const grouped = [];

  // Get all subfolders (dates)
  const resFolders = await drive.files.list({
    q: `'${folderId}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`,
    fields: "files(id,name)",
    pageSize: 100,
  });

  for (const folder of resFolders.data.files) {
    const date = folder.name; // folder name is the date like 2025-08-27

    // Get images in this date folder
    const resFiles = await drive.files.list({
      q: `'${folder.id}' in parents and mimeType contains 'image/' and trashed=false`,
      fields: "files(id,name,mimeType)",
      pageSize: 100,
    });

    const images = resFiles.data.files.map((f) => ({
      id: f.id,
      name: f.name,
      url: `/images/${f.id}`,
    }));

    grouped.push({ date, images });
  }

  return grouped;
}

// ------------------------------
// API: list all images grouped by date
// ------------------------------
app.get("/images", async (req, res) => {
  try {
    const folderId = "1crVJ8LCKZXWNv4H_vMmNxZrbfwcs7Ges"; // root Drive folder
    const grouped = await listImagesByDate(folderId);
    res.json(grouped);
  } catch (err) {
    console.error("Error fetching images:", err);
    res.status(500).send("Error fetching images");
  }
});

// ------------------------------
// API: stream individual image
// ------------------------------
app.get("/images/:id", async (req, res) => {
  const fileId = req.params.id;
  try {
    const meta = await drive.files.get({
      fileId,
      fields: "name,mimeType",
    });
    const mimeType = meta.data.mimeType || "application/octet-stream";
    res.setHeader("Content-Type", mimeType);

    const driveRes = await drive.files.get(
      { fileId, alt: "media" },
      { responseType: "stream" }
    );

    driveRes.data
      .on("error", (err) => {
        console.error("Error streaming file from Drive:", err);
        res.status(500).end("Error streaming image");
      })
      .pipe(res);
  } catch (err) {
    console.error("Error fetching image:", err);
    res.status(500).send("Error fetching image");
  }
});

// ------------------------------
// Serve frontend build (React)
// ------------------------------
const distPath = path.join(__dirname, "../frontend/dist");
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));

  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/images") || req.path.startsWith("/notes"))
      return next();
    res.sendFile(path.join(distPath, "index.html"));
  });
} else {
  console.warn(
    "Warning: frontend/dist not found. Build frontend first with `npm run build`"
  );
}

// ------------------------------
// Root route
// ------------------------------
app.get("/", (req, res) => {
  res.send(
    "Backend running — use /images to get list or serve frontend build."
  );
});

// ------------------------------
// Notes API (simple in-memory)
// ------------------------------
let notes = [];

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Note text required" });
  }
  const note = { id: Date.now(), text };
  notes.push(note);
  res.json(note);
});

// ------------------------------
// AI ROUTE
// ------------------------------
app.post("/api/ai", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "gemma3:1b",
      prompt: prompt,
      stream: false,
    });

    res.json({ text: response.data.response });
  } catch (error) {
    console.error("AI Error:", error.message);
    res.status(500).json({ error: "AI request failed" });
  }
});
// ------------------------------
// IMAGE ANALYZER (Ollama LLaVA)
// ------------------------------
app.post("/api/analyze-image", async (req, res) => {
  try {
    const { imageId } = req.body;

    if (!imageId) {
      return res.status(400).json({ error: "imageId is required" });
    }

    // 🔽 Step 1: Get image from Google Drive
    const driveRes = await drive.files.get(
      { fileId: imageId, alt: "media" },
      { responseType: "arraybuffer" }
    );

    // 🔽 Step 2: Convert to base64
    const base64Image = Buffer.from(driveRes.data).toString("base64");

    // 🔽 Step 3: Send to Ollama (LLaVA)
    const ollamaRes = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llava", // 🔥 IMPORTANT
        prompt:
          "Extract all readable text from this image and tell some thing about That text  max contains ardiuno, esp32 cam and give a short summary in simple English give fast replies.",
        images: [base64Image],
        stream: false,
      }
    );

    res.json({
      summary: ollamaRes.data.response,
    });
  } catch (error) {
    console.error("Image Analysis Error:", error.message);
    res.status(500).json({ error: "Image analysis failed" });
  }
});
// ------------------------------
// Start server
// ------------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Backend running at http://localhost:${PORT}`)
);
