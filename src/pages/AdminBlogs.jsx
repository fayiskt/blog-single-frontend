import { useEffect, useState } from "react";
import axios from "../api/axios";
import BlogCard from "../components/BlogCard";
import useAuth from "../hooks/useAuth";

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const { user } = useAuth();

  const fetchAdminBlogs = async () => {
    const res = await axios.get("/blogs/admin");
    setBlogs(res.data);
  };

  const deleteBlog = async (id) => {
    if (confirm("Delete this blog?")) {
      await axios.delete(`/blogs/${id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    }
  };

  useEffect(() => {
    fetchAdminBlogs();
  }, []);

  if (user?.role !== "admin") return <p>Unauthorized</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Blog Management</h1>
      {blogs.map((blog) => (
        <BlogCard
          key={blog._id}
          blog={blog}
          isOwner={true}
          onEdit={() => {}}
          onDelete={deleteBlog}
        />
      ))}
    </div>
  );
}
