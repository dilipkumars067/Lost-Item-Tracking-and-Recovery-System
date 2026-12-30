import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";
import "./Search.css";

function Search() {
  const [posts, setPosts] = useState([]);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/posts`);
      setPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filtered = posts.filter((item) =>
    item.title?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-page">

      <BackButton />

      <section className="search-hero">

        <h1>Find Lost & Found Items</h1>

        <p>
          Search through reported items and discover potential matches
          instantly using our smart search system.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search item name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

      </section>

      <section className="search-stats">

        <div className="stat">
          <h2>{posts.length}</h2>
          <span>Total Items</span>
        </div>

        <div className="stat">
          <h2>{filtered.length}</h2>
          <span>Results Found</span>
        </div>

        <div className="stat">
          <h2>98%</h2>
          <span>Success Rate</span>
        </div>

      </section>

      <section className="items-grid">

        {filtered.length === 0 ? (
          <div className="empty-state">
            No items found
          </div>
        ) : (
          filtered.map((item) => (
            <div key={item.id} className="item-card">

              <img src={item.image} alt={item.title} />

              <div className="item-content">

                <div
                  className={`status ${
                    item.status === "Claimed"
                      ? "claimed"
                      : "available"
                  }`}
                >
                  {item.status}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="meta">
                  📍 {item.location}
                </div>

                <div className="meta">
                  📞 {item.contact}
                </div>

                <button
                  onClick={() =>
                    navigate(`/details/${item.id}`)
                  }
                >
                  View Details
                </button>

              </div>

            </div>
          ))
        )}

      </section>

    </div>
  );
}

export default Search;
