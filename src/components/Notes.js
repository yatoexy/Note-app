
import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  doc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

function Notes({ user, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [noteTitle, setNoteTitle] = useState("");

 
  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(
      collection(db, "users", user.uid, "notes"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setNotes(data);
      }
    );
    return () => unsub();
  }, [user]);

  const selectNote = (note) => {
    setActiveId(note.id);
    setNoteText(note.text);
    setNoteTitle(note.title || "");
  };

  const createNote = async () => {
    const newDoc = await addDoc(collection(db, "users", user.uid, "notes"), {
      title: "Untitled",
      text: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    setActiveId(newDoc.id);
    setNoteText("");
    setNoteTitle("Untitled");
  };

  const saveNote = async () => {
    if (!activeId) return;
    await updateDoc(doc(db, "users", user.uid, "notes", activeId), {
      title: noteTitle || "Untitled",
      text: noteText,
      updatedAt: serverTimestamp(),
    });
    alert(" Note saved!");
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#111",
          borderRight: "1px solid #333",
          padding: "10px",
          color: "#fff",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>📒 Notes App</h2>
        <button
          onClick={createNote}
          style={{
            width: "100%",
            padding: "10px",
            background: "#444",
            color: "#fff",
            border: "none",
            marginBottom: "10px",
            cursor: "pointer",
          }}
        >
          + New Note
        </button>
        {notes.map((note) => (
          <div
            key={note.id}
            onClick={() => selectNote(note)}
            style={{
              padding: "10px",
              cursor: "pointer",
              borderBottom: "1px solid #333",
              background: activeId === note.id ? "#222" : "transparent",
            }}
          >
            {note.title || "Untitled"}
          </div>
        ))}
      </div>

      {/* Main area */}
      <div style={{ flex: 1, padding: "20px", background: "#000", color: "#fff" }}>
        {/*  Only top-right Logout button */}
        <div style={{ textAlign: "right" }}>
          <button
            onClick={onLogout}
            style={{
              background: "red",
              color: "#fff",
              border: "none",
              padding: "8px 15px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>

        {activeId ? (
          <>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Enter title..."
              style={{
                width: "100%",
                padding: "10px",
                fontSize: "18px",
                marginBottom: "10px",
              }}
            />
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              rows="20"
              style={{ width: "100%", padding: "10px", fontSize: "16px" }}
            />
            <br />
            <button
              onClick={saveNote}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                background: "#28a745",
                color: "#fff",
                border: "none",
                cursor: "pointer",
              }}
            >
              Save
            </button>
          </>
        ) : (
          <p>Select a note or create a new one.</p>
        )}
      </div>
    </div>
  );
}

export default Notes;
