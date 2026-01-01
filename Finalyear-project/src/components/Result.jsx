import React from "react";

function Result() {
  return (
    <div style={styles.page}>
      <h2>Result Page</h2>
      <p>Your prediction results will be displayed here.</p>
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

export default Result;
