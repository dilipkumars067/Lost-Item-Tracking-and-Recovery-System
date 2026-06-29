import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Post from "./pages/Post";
import Search from "./pages/Search";
import MyPosts from "./pages/MyPosts";
import Details from "./pages/Details";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/post" element={<Post />} />
      <Route path="/search" element={<Search />} />
      <Route path="/details/:id" element={<Details />} />
      <Route path="/myposts" element={<MyPosts />} />

    </Routes>
  );
}

export default App;