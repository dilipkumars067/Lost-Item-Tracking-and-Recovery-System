import { useState } from "react";
import axios from "axios";
import BackButton from "./BackButton";
import "./Post.css";

function Post() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const [image, setImage] = useState("");

  const convertBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => resolve(reader.result);
      reader.onerror = (err) => reject(err);
    });
  };

  const handleImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const base64 = await convertBase64(file);
    setImage(base64);
  };

  const handleSubmit = async () => {
    if (
      title.trim() === "" ||
      category.trim() === "" ||
      description.trim() === "" ||
      location.trim() === "" ||
      contact.trim() === "" ||
      image.trim() === ""
    ) {
      alert("❌ All fields are compulsory. Please fill everything.");
      return;
    }

    try {
      await axios.post(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/post-item`, {
        title,
        category,
        description,
        location,
        contact,
        image,
        user_email: localStorage.getItem("userEmail"),
      });

      alert("✅ Item Posted Successfully");

      setTitle("");
      setCategory("");
      setDescription("");
      setLocation("");
      setContact("");
      setImage("");
    } catch (err) {
      alert("❌ Failed to post item");
    }
  };

  return (
    <div className="post-page-modern">

      <div className="post-container">

        <BackButton />

        <div className="post-card-modern">

          <h1>📦 Report Found Item</h1>

          <p>All fields are mandatory before posting.</p>

          <input
            type="text"
            placeholder="Item Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category *</option>
            <option value="Electronics">Electronics</option>
            <option value="Wallet">Wallet</option>
            <option value="Bag">Bag</option>
            <option value="Keys">Keys</option>
            <option value="Documents">Documents</option>
            <option value="Books">Books</option>
            <option value="Others">Others</option>
          </select>

          <textarea
            placeholder="Description *"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location *"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <input
            type="text"
            placeholder="Contact Number *"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          {!image && (
            <p style={{ color: "#f87171", marginTop: "10px" }}>
              * Image is required
            </p>
          )}

          {image && (
            <img
              src={image}
              alt="preview"
              className="preview-img-modern"
            />
          )}

          <button onClick={handleSubmit}>
            Upload Item
          </button>

        </div>

      </div>

    </div>
  );
}

export default Post;
