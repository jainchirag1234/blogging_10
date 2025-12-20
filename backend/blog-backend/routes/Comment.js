const Comment = require("../models/Comment");

router.post("/comment/:blogId", async (req, res) => {
  const comment = await Comment.create({
    blogId: req.params.blogId,
    userName: req.body.userName,
    text: req.body.text,
  });

  res.json(comment);
});
