import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import PostDetails from "./pages/PostDetails";

function App() {
  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 900, margin: "20px auto", padding: 10 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={
            <ProtectedRoute>
              <div>Profile page (faqat kirganlarga)</div>
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </>
  );
}

export default App;
