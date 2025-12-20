import { useEffect, useState } from "react";
import axios from "axios";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/blogs")
      .then((res) => setBlogs(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Blogs</h2>

      {blogs.length === 0 && <p>No blogs available</p>}

      {blogs.map((blog) => (
        <div
          key={blog._id}
          style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}
        >
          <h3>{blog.title}</h3>
          <p>{blog.description}</p>
          <p>❤️ Likes: {blog.likes}</p>
        </div>
      ))}
    </div>
  );
};

export default BlogList;
