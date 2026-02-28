import React, { useState } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const sendToServer = async () => {
    if (!image) {
      alert("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      setLoading(true);
      setAvatarUrl(""); // clear old image

      const response = await axios.post(
        "http://localhost:5000/upload",
        formData
      );

      console.log("Server Response:", response.data);

      // Ensure valid URL
      if (response.data && response.data.image) {
        setAvatarUrl(response.data.image);
      } else {
        alert("No image received from server");
      }

    } catch (error) {
      console.error("Frontend Error:", error);
      alert("Error generating avatar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🤖 AI Avatar Generator</h1>

      <input type="file" onChange={handleUpload} />
      <br /><br />

      {preview && (
        <div>
          <h3>Selected Image:</h3>
          <img src={preview} alt="Preview" width="200" />
        </div>
      )}

      <br />

      <button onClick={sendToServer} disabled={loading}>
        {loading ? "Generating..." : "Generate Avatar"}
      </button>

      <br /><br />

      {avatarUrl && (
        <div>
          <h3>Generated Avatar:</h3>
          <img
            src={avatarUrl}
            alt="Avatar"
            width="300"
            style={{ borderRadius: "10px" }}
          />
        </div>
      )}
    </div>
  );
}

export default App;