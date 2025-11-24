import React, { useState, useRef, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function UserMenu() {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef();

  if (!user) return null;

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        className="user-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <img src={user.avatar} alt={user.name} className="user-avatar" />
        <span className="user-name">{user.name}</span>
      </button>
      
      {isOpen && (
        <div className="user-dropdown">
          <div className="user-info">
            <img src={user.avatar} alt={user.name} className="user-avatar" />
            <div>
              <div className="user-display-name">{user.name}</div>
              <div className="user-email">{user.email}</div>
            </div>
          </div>
          <hr />
          <button className="user-menu-item" onClick={logout}>
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}