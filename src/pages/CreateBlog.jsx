import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const [form, setForm] = useState({ title: "", description: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/blogs", form);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create blog");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Create New Blog</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 border"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Description"
          className="w-full p-2 border h-32"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <button className="bg-blue-600 text-white w-full py-2">Create</button>
      </form>
    </div>
  );
}
