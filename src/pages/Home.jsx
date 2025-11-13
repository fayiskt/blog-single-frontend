// import BlogCard from "../components/BlogCard";
import axios from "../api/axios";
import { useEffect, useState  } from "react";

export default function Home() {

  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
  const fetchData = async () => {
    const res = await axios.get("/blogs/");
    console.log(res);
    setBlogs(res.data);
  };

  fetchData();
}, []);  

  return (
  <div>
    {blogs.map((item) => (
      <div key={item._id} style={{ border: "1px solid #ccc", marginBottom: "1rem", padding: "1rem" }}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <small>
          By: {item.user.name} ({item.user.username})
        </small>
        <br />
        <small>Created At: {new Date(item.createdAt).toLocaleString()}</small>
      </div>
    ))}
  </div>
);
}
