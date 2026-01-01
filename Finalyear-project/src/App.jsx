import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import from components folder
import Home from "./components/Home";
import Health from "./components/Health";
import Result from "./components/Result";
import ChatBot from "./components/ChatBot";
import Login from "./components/Login .jsx";
import Predict from "./components/Predict";
import Signup from "./components/Signup";


function App() {
  return (
    <Router>
      <div style={styles.container}>
        {/* Navbar */}
        <nav style={styles.navbar}>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/health" style={styles.navLink}>Health</Link>
          <Link to="/result" style={styles.navLink}>Result</Link>
          <Link to="/chatbot" style={styles.navLink}>ChatBot</Link>
          <Link to="/predict" style={styles.navLink}>Predict Fetal Health</Link>
          <Link to="/login" style={styles.navLink}>Login</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/health" element={<Health />} />
          <Route path="/result" element={<Result />} />
          <Route path="/chatbot" element={<ChatBot />} />
          <Route path="/predict" element={<Predict/>}/>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup/>}/>
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(180deg, #fdf0f5, #ffe9d6)",
    minHeight: "100vh",
  },
  navbar: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    padding: "15px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  navLink: {
    textDecoration: "none",
    color: "white",
    backgroundColor: "#1E90FF",
    padding: "8px 15px",
    borderRadius: "8px",
    transition: "0.3s",
  },
};

export default App;
