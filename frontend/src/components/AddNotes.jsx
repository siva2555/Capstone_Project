import React, { useState } from "react";

export default function AddNotes() {
  const [newNote, setNewNote] = useState("");

  const addNote = async () => {
    if (!newNote.trim()) return;
    try {
      const res = await fetch("http://localhost:5000/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newNote }),
      });
      const note = await res.json();
      alert("Note added: " + note.text);
      setNewNote("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page-container">
      <h2>Add New Note</h2>
      <div className="add-note">
        <input
          type="text"
          value={newNote}
          placeholder="Write a note..."
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button onClick={addNote}>Add Note</button>
      </div>
    </div>
  );
}
