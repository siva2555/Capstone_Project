import React, { useEffect, useState } from "react";

export default function ClassImages() {
  const [images, setImages] = useState([]); // now grouped by date
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  const safeFetchJSON = async (url) => {
    try {
      const res = await fetch(url);
      const text = await res.text();
      if (text.startsWith("<"))
        throw new Error("Server returned HTML instead of JSON");
      return JSON.parse(text);
    } catch (err) {
      console.error(`Error fetching ${url}:`, err);
      return [];
    }
  };

  useEffect(() => {
    safeFetchJSON("http://localhost:5000/images").then(setImages);
    safeFetchJSON("http://localhost:5000/notes").then(setNotes);
  }, []);

  const addNote = async () => {
    if (!newNote.trim()) return;
    try {
      const res = await fetch("http://localhost:5000/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newNote }),
      });
      const note = await res.json();
      setNotes([...notes, note]);
      setNewNote("");
    } catch (err) {
      console.error("Error adding note:", err);
    }
  };

  return (
    <div className="page-container">
      <h2>📌 Class Images</h2>

      {images.length === 0 ? (
        <p className="loading">Loading images...</p>
      ) : (
        images.map((group) => (
          <div key={group.date} className="date-group">
            <h3>📅 {group.date}</h3>
            <div className="gallery">
              {group.images.map((img) => (
                <div key={img.id} className="image-card">
                  <img src={img.url} alt={img.name} />
                  <p className="image-name">{img.name}</p>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <div className="notes-section">
        <h2>📝 Notes</h2>
        <div className="add-note">
          <input
            type="text"
            value={newNote}
            placeholder="Write a note..."
            onChange={(e) => setNewNote(e.target.value)}
          />
          <button onClick={addNote}>Add Note</button>
        </div>
        <ul className="notes-list">
          {notes.length === 0 ? (
            <p>No notes yet.</p>
          ) : (
            notes.map((note) => <li key={note.id}>{note.text}</li>)
          )}
        </ul>
      </div>
    </div>
  );
}
