const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();
app.use(cors());

// Storage setup
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("image"), (req, res) => {
  console.log(req.file);
  res.json({ message: "Image received successfully!" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});