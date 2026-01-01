import React from "react";
import PregBotLogo from "../assets/pregbot1_logo1.jpg"; // replace with correct image path

function Login() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Logo + Title Row */}
        <div style={styles.headerRow}>
          <img src={PregBotLogo} alt="PregBot" style={styles.logo} />
          <h2 style={styles.logoText}>PregAIBot</h2>
        </div>

        {/* Title and Subtitle */}
        <h3 style={styles.title}>Hello! let's get started</h3>
        <p style={styles.subtitle}>Sign in to continue.</p>

        {/* Input Fields */}
        <input type="email" placeholder="Email" style={styles.input} />
        <input type="password" placeholder="Password" style={styles.input} />

        {/* Sign In Button */}
        <button style={styles.button}>Sign In</button>

        {/* Extra Options */}
        <div style={styles.optionsRow}>
          <label style={styles.checkboxContainer}>
            <input type="checkbox" style={styles.checkbox} />
            <span>Keep me signed in</span>
          </label>
          <a href="#" style={styles.forgotPassword}>
            Forgot password?
          </a>
        </div>

        {/* Create Account */}
        <p style={styles.signup}>
          Don’t have an account?{" "}
          <a href="#" style={styles.createLink}>
            Create
          </a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100vw",
    height: "100vh",
    backgroundColor: "#f4eff7",
  },
  card: {
    width: "390px",
    padding: "30px 30px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0px 4px 14px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },

  /* ✅ Logo & Title Row */
  headerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: "15px",
  },
  logo: {
    width: "70px",
    height: "70px",
    marginRight: "12px",
  },
  logoText: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#222",
    margin: 0,
  },

  /* ✅ Form Headings */
  title: {
    fontSize: "18px",
    fontWeight: "600",
    margin: "5px 0",
    color: "#222",
  },
  subtitle: {
    color: "#666",
    marginBottom: "20px",
    fontSize: "14px",
  },

  /* ✅ Input Fields */
  input: {
    width: "100%",
    padding: "12px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

  /* ✅ Bigger Sign In Button */
  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "8px",
    border: "none",
    backgroundImage: "linear-gradient(to right, #ff416c, #8e2de2)",
    color: "#fff",
    cursor: "pointer",
    marginTop: "15px",
    fontSize: "16px",
    fontWeight: "bold",
  },

  optionsRow: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  checkboxContainer: {
    display: "flex",
    alignItems: "center",
    fontSize: "14px",
    color: "#555",
  },
  checkbox: {
    marginRight: "6px",
    cursor: "pointer",
  },
  forgotPassword: {
    fontSize: "14px",
    color: "#007bff",
    textDecoration: "none",
  },
  signup: {
    marginTop: "20px",
    fontSize: "14px",
  },
  createLink: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Login;      