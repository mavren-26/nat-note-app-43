import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/notes").then(res => setNotes(res.data));
  }, []);

  const addNote = async () => {
    if (!title || !content) return;
    const res = await axios.post("http://localhost:5000/api/notes", { title, content });
    setNotes([res.data, ...notes]);
    setTitle("");
    setContent("");
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/api/notes/${id}`);
    setNotes(notes.filter(note => note._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <div className="max-w-md w-full bg-white p-6 rounded-2xl shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">📝 Minimal Notes</h1>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full border p-2 mb-2 rounded"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note..."
          className="w-full border p-2 mb-2 rounded"
        />
        <button
          onClick={addNote}
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
        >
          Add Note
        </button>
      </div>

      <div className="mt-6 grid gap-4 w-full max-w-md">
        {notes.map(note => (
          <div key={note._id} className="bg-white p-4 rounded-2xl shadow flex justify-between items-center">
            <div>
              <h2 className="font-semibold">{note.title}</h2>
              <p className="text-gray-600">{note.content}</p>
            </div>
            <button onClick={() => deleteNote(note._id)} className="text-red-500 font-bold">✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
