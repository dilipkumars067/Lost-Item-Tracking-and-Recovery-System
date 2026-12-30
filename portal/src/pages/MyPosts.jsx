import { useEffect, useState } from "react";
import axios from "axios";
import BackButton from "./BackButton";
import "./MyPosts.css";

function MyPosts() {
  const [posts, setPosts] = useState([]);
  const email = localStorage.getItem("userEmail");

  useEffect(() => {
    if (email) {
      fetchPosts();
    }
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/myposts/${email}`
      );
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deletePost = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/delete/${id}`
      );
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  const claimItem = async (id) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/claim/${id}`
      );
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  const initial =
    email?.charAt(0).toUpperCase() || "U";

  return (
    <div className="myposts-page">

      <BackButton />

      <section className="myposts-hero">

        <div className="hero-left">

          <span className="mypost-badge">
            Dashboard
          </span>

          <h1>My Reported Items</h1>

          <p>
            Manage your reported items, mark
            them as claimed, or remove them
            from the platform.
          </p>

        </div>

        <div className="hero-user">

          <div className="hero-avatar">
            {initial}
          </div>

          <div>
            <h3>{email}</h3>
            <span>Active User</span>
          </div>

        </div>

      </section>

      <section className="mypost-stats">

        <div className="stat-box">
          <h2>{posts.length}</h2>
          <p>Total Posts</p>
        </div>

        <div className="stat-box">
          <h2>
            {
              posts.filter(
                (x) => x.status === "Claimed"
              ).length
            }
          </h2>
          <p>Claimed</p>
        </div>

        <div className="stat-box">
          <h2>
            {
              posts.filter(
                (x) => x.status !== "Claimed"
              ).length
            }
          </h2>
          <p>Available</p>
        </div>

      </section>

      {posts.length === 0 ? (
        <div className="empty-posts">
          No Posts Found
        </div>
      ) : (
        <section className="myposts-grid">

          {posts.map((item) => (

            <div
              key={item.id}
              className="mypost-card"
            >

              <img
                src={item.image}
                alt={item.title}
              />

              <div className="mypost-content">

                <div
                  className={`mypost-status ${
                    item.status === "Claimed"
                      ? "claimed"
                      : "available"
                  }`}
                >
                  {item.status}
                </div>

                <h2>{item.title}</h2>

                <p>
                  {item.description}
                </p>

                <div className="mypost-meta">
                  📂 {item.category}
                </div>

                <div className="mypost-meta">
                  📍 {item.location}
                </div>

                <div className="mypost-meta">
                  📞 {item.contact}
                </div>

                <div className="mypost-meta">
                  🆔 #{item.id}
                </div>

                {item.status !==
                  "Claimed" && (
                  <button
                    className="claim-btn"
                    onClick={() =>
                      claimItem(item.id)
                    }
                  >
                    Mark As Claimed
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={() =>
                    deletePost(item.id)
                  }
                >
                  Delete Post
                </button>

              </div>

            </div>

          ))}

        </section>
      )}

    </div>
  );
}

export default MyPosts;
