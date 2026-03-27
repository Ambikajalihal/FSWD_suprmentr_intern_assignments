import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { FaHome, FaTasks, FaSmile } from "react-icons/fa";

import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Mood from "./pages/Mood";

function App() {

const [dark, setDark] = useState(false);

return (
<div className={dark ? "dark" : "light"}>

<Router>

<div className="app">

{/* SIDEBAR */}
<div className="sidebar">
<h2>🚀 MyApp</h2>

<NavLink to="/" end><FaHome /> Home</NavLink>
<NavLink to="/tasks"><FaTasks /> Tasks</NavLink>
<NavLink to="/mood"><FaSmile /> Mood</NavLink>

<button className="toggle" onClick={() => setDark(!dark)}>
{dark ? "☀️" : "🌙"}
</button>
</div>

{/* MAIN */}
<div className="main">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/tasks" element={<Tasks />} />
<Route path="/mood" element={<Mood />} />
</Routes>
</div>

</div>

</Router>
</div>
);
}

export default App;