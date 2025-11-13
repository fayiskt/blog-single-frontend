export default function BlogCard({ blog, isOwner, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded shadow p-4 mb-4">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p className="text-gray-700">{blog.description}</p>
      <p className="text-sm text-gray-500 mt-2">By: {blog.user?.name || "You"}</p>
      {isOwner && (
        <div className="flex gap-2 mt-2">
          <button onClick={() => onEdit(blog)} className="text-blue-600">Edit</button>
          <button onClick={() => onDelete(blog._id)} className="text-red-600">Delete</button>
        </div>
      )}
    </div>
  );
}
