import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import AddBlog from "./pages/AddBlog";
import BlogList from "./pages/BlogList";

const App = () => {
  return (
    <BrowserRouter>
      <nav style={{ padding: 10, background: "#eee" }}>
        <Link to="/">Blogs</Link> | <Link to="/login">Admin Login</Link> |{" "}
        <Link to="/add-blog">Add Blog</Link>
      </nav>

      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-blog" element={<AddBlog />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
