import { useState } from "react";
import api from "../api";

export default function NoteForm({ refresh }) {
  const [title, setTitle] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/notes", { title });
    setTitle("");
    refresh();
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Write a cute note ✨"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
