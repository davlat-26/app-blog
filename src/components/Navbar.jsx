import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Navbar() {
  const user = useSelector(s => s.auth.user);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const handleLogout = async () => {
    await dispatch(logout());
    nav("/login");
  };

  return (
    <nav style={{ display:"flex", justifyContent:"space-between", padding:10, borderBottom:"1px solid #ddd" }}>
      <div>
        <Link to="/">BlogApp</Link>
      </div>
      <div>
        <Link to="/">Home</Link> {" | "}
        {user ? (
          <>
            <Link to="/profile">{user.name}</Link> {" | "}
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link> {" | "}
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
