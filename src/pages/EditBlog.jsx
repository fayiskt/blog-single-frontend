import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axios";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         const res = await axios.get(`/blogs/${id}`);
//         setTitle(res.data.title);
//         setDescription(res.data.description);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching blog:", error);
//       }
//     };

//     fetchBlog();
//   }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.put(`/blogs/${id}`, { title, description });
      console.log(result)
      navigate("/profile"); // redirect after success
    } catch (error) {
      console.error("Update failed:", error);
      navigate("/login");

    }
  };

//   if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Edit Blog</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            className="w-full p-2 border rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            className="w-full p-2 border rounded"
            rows="6"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Update Blog
        </button>
      </form>
    </div>
  );
}
