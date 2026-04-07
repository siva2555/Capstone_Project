import React, { useEffect, useState } from "react";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  // Fetch images
  useEffect(() => {
    fetch("http://localhost:5000/images")
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch((err) => console.error("Error fetching images:", err));
  }, []);

  // Fetch notes
  useEffect(() => {
    fetch("http://localhost:5000/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data))
      .catch((err) => console.error("Error fetching notes:", err));
  }, []);

  // Add note
  const addNote = () => {
    if (!newNote.trim()) return;

    fetch("http://localhost:5000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newNote }),
    })
      .then((res) => res.json())
      .then((note) => {
        setNotes([...notes, note]);
        setNewNote("");
      })
      .catch((err) => console.error("Error adding note:", err));
  };

  return (
    <div>
      <h2>📌 Class Images</h2>
      <div className="gallery">
        {!images || images.length === 0 ? (
          <p>Loading images...</p>
        ) : (
          images.map((img) => (
            <div key={img.id} className="card">
              <img src={img.url} alt={img.name} />
              <p>{img.name}</p>
            </div>
          ))
        )}
      </div>

      <h2>📝 Notes</h2>
      <div className="notes-section">
        <input
          type="text"
          value={newNote}
          placeholder="Write a note..."
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button onClick={addNote}>Add Note</button>

        <ul>
          {notes.map((note) => (
            <li key={note.id}>{note.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
