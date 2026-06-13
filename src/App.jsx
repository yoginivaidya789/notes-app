import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleAddOrUpdate = () => {
    if (title.trim() === "" || note.trim() === "") return;

    if (editId) {
      setNotes(
        notes.map((n) =>
          n.id === editId ? { ...n, title, note } : n
        )
      );
      setEditId(null);
    } else {

      const newNote = {
        id: Date.now(),
        title,
        note,
      };
      setNotes([newNote, ...notes]);
    }

    setTitle("");
    setNote("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const editNote = (n) => {
    setTitle(n.title);
    setNote(n.note);
    setEditId(n.id);
  };

  return (
    <div className="container">
      {/* LEFT SIDE */}
      <div className="left">
        <h1>Notes App</h1>

        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        ></textarea>

        <button onClick={handleAddOrUpdate}>
          {editId ? "Update Note" : "Add Note"}
        </button>
      </div>

      <div className="right">
        <h2>Saved Notes</h2>

        {notes.length === 0 ? (
          <p>No notes yet</p>
        ) : (
          notes.map((n) => (
            <div className="card" key={n.id}>
              <h3>{n.title}</h3>
              <p>{n.note}</p>

              <div style={{ marginTop: "10px" }}>
                <button onClick={() => editNote(n)}>
                  Edit
                </button>

                <button
                  onClick={() => deleteNote(n.id)}
                  style={{ marginLeft: "10px", background: "white", color: "black" }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}