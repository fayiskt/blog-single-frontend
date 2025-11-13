import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import EditBlog from "./pages/EditBlog";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./routes/ProtectedRoute";
import AccessRedux from "./pages/AccessRedux";
import Layout from "./pages/Layout";
import CreateBlog from "./pages/CreateBlog";
import AdminBlogs from "./pages/AdminBlogs";

export default function App() {
  return (
    <>  
      {/* <Navbar /> */}
      <div className="container mx-auto mt-4 px-4">
        <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> 
          {/* <Route path="/profile" element={<Profile />} />  */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="*" element={<NotFound />} />
          <Route path="/create" element={
            <ProtectedRoute>
              <CreateBlog />
            </ProtectedRoute>
          } />
          <Route path="/admin/blogs" element={
            <ProtectedRoute>
              <AdminBlogs />
            </ProtectedRoute>
          } />
          <Route path="/blogs/:id/edit" element={<EditBlog />} />
          <Route path="/access" element={<AccessRedux />} />
        </Route>
        </Routes>
      </div>
    </>
  );
}
