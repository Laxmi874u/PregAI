import React from "react";

function Health() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Health Page</h2>
        <p>Here you can predict fetal health conditions.</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100vw",   // full width
    height: "100vh",  // full height
    margin: 0,
    padding: 0,
    backgroundColor: "#f0f8ff",
  },
  card: {
    padding: "40px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "400px",
  },
};

export default Health;
