import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { TodoContext } from "../context/TodoContext";


export default function Header() {
const { toggleTheme, theme } = useContext(ThemeContext);
const { tasks } = useContext(TodoContext);
const [query, setQuery] = useState("");
const navigate = useNavigate();


const remaining = tasks.filter((t) => !t.done).length;


function handleSearch(e) {
e.preventDefault();
navigate(`/todo?search=${encodeURIComponent(query)}`);
}


return (
<header className="site-header" role="banner">
<div className="brand">
<h1 className="logo">Tidy</h1>
<small className="tagline">Clean tasks. Clear mind.</small>
</div>


<nav className="site-nav" aria-label="Main navigation">
<NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
<NavLink to="/todo" className={({ isActive }) => (isActive ? "active" : "")}>To-Do</NavLink>
<NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>Contact</NavLink>
<NavLink to="/Settings" className={({ isActive }) => (isActive ? "active" : "")}>Settings</NavLink>
</nav>


<div className="header-actions">
<form onSubmit={handleSearch} className="search-form" role="search" aria-label="Search tasks">
<label htmlFor="search" className="sr-only">Search tasks</label>
<input id="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tasks..." />
<button className="btn small" type="submit">Go</button>
</form>


<div className="task-summary" aria-live="polite">Remaining: <strong>{remaining}</strong></div>


<button onClick={toggleTheme} className="btn" aria-pressed={theme === "dark"} title="Toggle dark mode">
{theme === "light" ? "Dark" : "Light"}
</button>
</div>
</header>
);
}