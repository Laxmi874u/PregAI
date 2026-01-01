import React from "react";

function Predict() {
  return (
    <div style={styles.page}>
      <h1>Predict Fetal Health</h1>
      <p>This page will show prediction results based on input data.</p>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: "100vw",
    height: "100vh",
    textAlign: "center",
    padding: "20px",
    boxSizing: "border-box",
    backgroundColor: "#f5f5f5", // optional background color
  },
};

export default Predict;
