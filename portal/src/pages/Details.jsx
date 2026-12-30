import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./Details.css";

function Details() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);

  useEffect(() => {
    fetchItem();
  }, []);

  const fetchItem = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/posts`);

      const found = res.data.find(
        (p) => String(p.id) === String(id)
      );

      setItem(found);
    } catch (error) {
      console.log(error);
    }
  };

  if (!item) {
    return (
      <div className="detailss-page">
        <button
          className="details-back-btn"
          onClick={() => navigate("/search")}
        >
          ← Back to Search
        </button>

        <p style={{ color: "white", padding: "20px" }}>
          Loading...
        </p>
      </div>
    );
  }

  return (
    <div className="detailss-page">

      <button
        className="details-back-btn"
        onClick={() => navigate("/search")}
      >
        ← Back to Search
      </button>

      <div className="detailss-card">

        <img
          src={item.image}
          alt={item.title}
        />

        <h1>{item.title}</h1>

        <p>{item.description}</p>

        <h3>🆔 Item ID: {item.id}</h3>

        <h3>📍 Location: {item.location}</h3>

        <h3>📞 Contact: {item.contact}</h3>

        <h3>📂 Category: {item.category}</h3>

        <div
          className={`status ${
            item.status === "Claimed"
              ? "claimed"
              : "available"
          }`}
        >
          {item.status}
        </div>

      </div>

    </div>
  );
}

export default Details;
