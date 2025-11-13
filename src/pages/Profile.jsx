import { useEffect, useState } from "react";
import axios from "../api/axios";
import BlogCard from "../components/BlogCard";
import { useNavigate } from "react-router-dom";
//import useAuth from "../hooks/useAuth";

export default function Profile() {
    const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  //const { user } = useAuth();

  const fetchMyBlogs = async () => {
    const res = await axios.get("/blogs/my");
    // console.log(res);
    setBlogs(res.data);
  };

  const deleteBlog = async (id) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      await axios.delete(`/blogs/${id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    }
  };

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Blogs</h1>
      {blogs.length > 0 ? (
        blogs.map((blog) => (
          <BlogCard
            key={blog._id}
            blog={blog}
            isOwner={true}
            onEdit={() => navigate(`/blogs/${blog._id}/edit`)}
            onDelete={deleteBlog}
          />
        ))
      ) : (
        <p>No blogs yet.</p>
      )}
    </div>
  );
}
