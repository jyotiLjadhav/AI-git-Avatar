const express = require("express");
const multer = require("multer");
const cors = require("cors");
const Replicate = require("replicate");
require("dotenv").config();

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

app.post("/upload", upload.single("image"), async (req, res) => {
  try {
    console.log("Generating avatar...");

    const prediction = await replicate.predictions.create({
      model: "black-forest-labs/flux-1.1-pro",
      input: {
        prompt:
          "Ultra realistic professional LinkedIn profile avatar, studio lighting, sharp focus, high quality",
        aspect_ratio: "1:1",
        output_format: "png",
      },
    });

    const result = await replicate.wait(prediction);

    console.log("Full Result:", result);

    // FIX: handle both array and string outputs
    let imageUrl;

    if (Array.isArray(result.output)) {
      imageUrl = result.output[0];
    } else {
      imageUrl = result.output;
    }

    console.log("Image URL:", imageUrl);

    res.json({ image: imageUrl });

  } catch (error) {
    console.error("FULL ERROR:", error);
    res.status(500).json({ error: "Avatar generation failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});