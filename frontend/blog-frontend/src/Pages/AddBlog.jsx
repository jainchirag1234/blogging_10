const AddBlog = () => {
  const addBlog = async () => {
    try {
      await API.post("/blogs", {
        title: "My Blog Title",
        description: "This is blog description",
        mediaUrl: "",
      });

      alert("Blog Added Successfully");
    } catch (err) {
      alert("Unauthorized / Login Required");
    }
  };

  return (
    <div>
      <h2>Add Blog</h2>
      <button onClick={addBlog}>Add Blog</button>
    </div>
  );
};

export default AddBlog;
