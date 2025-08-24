import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialNotes = [
  {
    title: "Attend Yoga Classes Next Week",
    content: "As a way to prioritize my physical and mental well-being...",
    date: "6th Apr 2024",
    tags: ["Yoga", "Fitness"],
    pinned: true,
  },
  {
    title: "Prepare for Interview",
    content: "Tomorrow I have an important interview scheduled for a job...",
    date: "6th Apr 2024",
    tags: ["Interview", "Preparation"],
    pinned: false,
  },
  // ... more notes as needed
];

const Navbar = ({ userName, onLogout, searchQuery, setSearchQuery }) => {
  const getInitials = (name) => {
    if (!name) return "";
    return name
      .split(" ")
      .map((n) => n[0].toUpperCase())
      .join("")
      .substring(0, 2);
  };

  return (
    <nav
      style={{
        padding: "16px 32px",
        background: "#fff",
        borderBottom: "1px solid #eee",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "1.25em" }}>Notes</div>
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <input
          type="text"
          placeholder="Search notes"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: "240px",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
            fontSize: "1em",
            background: "#f3f4f6",
          }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "#e9e9f9",
            color: "#555",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            fontSize: "1em",
          }}
        >
          {getInitials(userName)}
        </div>
        <span>{userName}</span>
        <button
          onClick={onLogout}
          style={{
            background: "none",
            border: "none",
            color: "#1877f2",
            cursor: "pointer",
            fontSize: "1em",
            marginLeft: "12px",
            textDecoration: "underline",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

const Home = () => {
  const [notes, setNotes] = useState(initialNotes);
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
    tags: [],
    tagInput: "",
    pinned: false,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const userName = "Test User";

  // Logout action
  const onLogout = () => {
    navigate("/login");
  };

  // Modal open for adding
  const handleAddButtonClick = () => {
    setShowModal(true);
    setEditIndex(null);
    setNewNote({ title: "", content: "", tags: [], tagInput: "", pinned: false });
  };

  // Modal open for editing
  const handleEdit = (i) => {
    setEditIndex(i);
    setShowModal(true);
    setNewNote({ ...notes[i], tagInput: "" });
  };

  // Delete note
  const handleDelete = (i) => {
    setNotes(notes.filter((_, idx) => idx !== i));
  };

  // Toggle pin
  const handlePin = (i) => {
    setNotes(
      notes.map((note, idx) =>
        idx === i ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  // Add tag to tags array
  const handleAddTag = () => {
    const tag = newNote.tagInput.trim();
    if (tag && !newNote.tags.includes(tag)) {
      setNewNote({
        ...newNote,
        tags: [...newNote.tags, tag],
        tagInput: "",
      });
    }
  };

  // Input change
  const handleChange = (e) => {
    setNewNote({ ...newNote, [e.target.name]: e.target.value });
  };

  // Add/Edit note submit
  const handleAddOrEditNote = () => {
    if (newNote.title && newNote.content) {
      const dateFormatted = new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      const noteObj = {
        ...newNote,
        date: dateFormatted,
      };

      if (editIndex !== null) {
        // Edit mode
        const updatedNotes = notes.map((note, idx) =>
          idx === editIndex ? noteObj : note
        );
        setNotes(updatedNotes);
      } else {
        // Add mode
        setNotes([...notes, noteObj]);
      }
      setShowModal(false);
      setNewNote({ title: "", content: "", tags: [], tagInput: "", pinned: false });
    }
  };

  // Close modal
  const handleCloseModal = () => {
    setShowModal(false);
    setEditIndex(null);
    setNewNote({ title: "", content: "", tags: [], tagInput: "", pinned: false });
  };

  // Filtering, pinned notes first
  const filteredNotes = notes
    .filter(
      (note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        )
    )
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <div style={{ background: "#f9fafb", minHeight: "100vh" }}>
      <Navbar
        userName={userName}
        onLogout={onLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <div style={{ padding: "32px" }}>
        {/* Notes grid */}
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "20px" }}>
          {filteredNotes.length === 0 ? (
            // Show empty illustration like your 3rd image
            <div style={{ margin: "40px auto", textAlign: "center", width: "100%" }}>
              <div>
                {/* Optionally use an SVG or Illustration for clipboard */}
                <span style={{ fontSize: "60px" }}>📋📋</span>
              </div>
              <p style={{ fontSize: "1.2em", color: "#888" }}>
                Oops! No notes found matching your search.
              </p>
            </div>
          ) : (
            filteredNotes.map((note, idx) => (
              <div
                key={idx}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "20px",
                  width: "300px",
                  background: "#fff",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                  marginBottom: "12px",
                  position: "relative",
                }}
              >
                <div style={{ position: "absolute", right: "12px", top: "12px", display: "flex", gap: "8px" }}>
                  {/* Pin/Unpin icon */}
                  <span
                    style={{
                      cursor: "pointer",
                      color: note.pinned ? "#1877f2" : "#aaa",
                      fontSize: "1.15em",
                    }}
                    title={note.pinned ? "Unpin this note" : "Pin this note"}
                    onClick={() => handlePin(idx)}
                  >
                    {note.pinned ? "📌" : "📍"}
                  </span>
                  {/* Edit icon */}
                  <span
                    style={{
                      cursor: "pointer",
                      color: "#555",
                      fontSize: "1.05em",
                    }}
                    title="Edit"
                    onClick={() => handleEdit(idx)}
                  >
                    ✏️
                  </span>
                  {/* Delete icon */}
                  <span
                    style={{
                      cursor: "pointer",
                      color: "#f44336",
                      fontSize: "1.05em",
                    }}
                    title="Delete"
                    onClick={() => handleDelete(idx)}
                  >
                    🗑️
                  </span>
                </div>
                <h3>{note.title}</h3>
                <div style={{ fontSize: "0.85em", color: "#888" }}>{note.date}</div>
                <p>{note.content}</p>
                {note.tags.length > 0 && (
                  <div style={{ marginTop: "8px" }}>
                    {note.tags.map((tag, i) => (
                      <span
                        key={i}
                        style={{
                          backgroundColor: "#e9e9f9",
                          color: "#555",
                          borderRadius: "6px",
                          padding: "2px 8px",
                          marginRight: "4px",
                          fontSize: "0.8em",
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Add note button */}
        <button
          aria-label="Add Note"
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            borderRadius: "50%",
            background: "#1877f2",
            color: "#fff",
            width: "56px",
            height: "56px",
            fontSize: "2em",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            border: "none",
            cursor: "pointer",
          }}
          onClick={handleAddButtonClick}
        >
          +
        </button>

        {/* Modal for adding and editing notes */}
        {showModal && (
          <div
            role="dialog"
            aria-modal="true"
            style={{
              position: "fixed",
              top: "0",
              left: "0",
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.15)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: "1000",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "32px",
                borderRadius: "10px",
                minWidth: "350px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
                position: "relative",
              }}
            >
              <button
                onClick={handleCloseModal}
                aria-label="Close"
                style={{
                  position: "absolute",
                  right: "18px",
                  top: "12px",
                  border: "none",
                  background: "none",
                  fontSize: "1.5em",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
              <h2>{editIndex !== null ? "Edit Note" : "Add Note"}</h2>
              <input
                type="text"
                name="title"
                value={newNote.title}
                onChange={handleChange}
                placeholder="Title"
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
                aria-label="Note title"
              />
              <textarea
                name="content"
                value={newNote.content}
                onChange={handleChange}
                placeholder="Content"
                rows={4}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
                aria-label="Note content"
              />
              <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
                <input
                  type="text"
                  name="tagInput"
                  value={newNote.tagInput}
                  onChange={handleChange}
                  placeholder="Add tags"
                  style={{
                    flex: "1",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                  aria-label="Add tag"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "6px",
                    background: "#1877f2",
                    color: "#fff",
                    border: "none",
                  }}
                  aria-label="Add tag button"
                >
                  +
                </button>
              </div>
              <div style={{ marginBottom: "10px" }}>
                {newNote.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: "#e9e9f9",
                      color: "#555",
                      borderRadius: "6px",
                      padding: "2px 8px",
                      marginRight: "4px",
                      fontSize: "0.8em",
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div style={{ marginBottom: "18px" }}>
                <label>
                  <input
                    type="checkbox"
                    checked={newNote.pinned}
                    onChange={(e) =>
                      setNewNote({ ...newNote, pinned: e.target.checked })
                    }
                    style={{ marginRight: "8px" }}
                  />
                  Pin this note
                </label>
              </div>
              <button
                onClick={handleAddOrEditNote}
                disabled={!newNote.title || !newNote.content}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginTop: "6px",
                  backgroundColor: !newNote.title || !newNote.content ? "#8bb7f9" : "#1877f2",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "bold",
                  fontSize: "1em",
                  cursor: !newNote.title || !newNote.content ? "not-allowed" : "pointer",
                }}
                aria-disabled={!newNote.title || !newNote.content}
              >
                {editIndex !== null ? "Update" : "Add"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
