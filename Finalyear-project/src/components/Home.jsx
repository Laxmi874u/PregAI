import React, { useState, useEffect } from "react";
import BabyLow from "../assets/BabyLow.png";
import WomenLow from "../assets/WomenLow.png";
import Fetus from "../assets/BabyLow.png"; // add more images if you want
import DoctorImage from "../assets/WomenLow.png"; // replace with your image
import MotherImage from "../assets/WomenLow.png"; // replace with your image
import DoctorImage1 from "../assets/WomenLow.png"; // replace with your image
import MotherImage2 from "../assets/WomenLow.png"; // replace with your image

// ================= Hero Section (Slideshow) =================
function Home() {
  const slides = [
    {
      imageLeft: BabyLow,
      imageRight: WomenLow,
      caption:
        "PregAI — Machine Learning-Based Fetal Health Prediction and Intelligent Chatbot Support System for Early Detection of Pregnancy Complications",
    },
    {
      imageLeft: WomenLow,
      imageRight: Fetus,
      caption: "Pregnancy Support — Providing pregnancy care using AI and NLP",
    },
    {
      imageLeft: Fetus,
      imageRight: BabyLow,
      caption: "Early Detection and Care — Smarter health with AI insights",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const styles = {
    hero: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100vw",
      height: "100vh",
      background: "linear-gradient(135deg, #fceabb, #f8b500)",
      overflow: "hidden",
      position: "relative",
      padding: "0 20px",
      boxSizing: "border-box",
      transition: "all 0.5s ease-in-out",
    },
    image: {
      width: "25%",
      height: "auto",
      borderRadius: "20px",
      objectFit: "cover",
      boxShadow: "0 8px 16px rgba(0,0,0,0.15)",
      transition: "transform 0.3s ease",
    },
    text: {
      position: "absolute",
      left: "50%",
      top: "50%",
      transform: "translate(-50%, -50%)",
      textAlign: "center",
      fontSize: "22px", // smaller text
      fontWeight: "600",
      color: "#222",
      lineHeight: "1.4",
      pointerEvents: "none",
      maxWidth: "60%",
      transition: "opacity 0.5s ease-in-out",
    },
    button: {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      background: "rgba(0,0,0,0.5)",
      color: "#fff",
      border: "none",
      padding: "10px 15px",
      cursor: "pointer",
      borderRadius: "50%",
      fontSize: "18px",
    },
    leftBtn: {
      left: "10px",
    },
    rightBtn: {
      right: "10px",
    },
  };

  const goPrev = () => {
    setCurrentIndex(
      currentIndex === 0 ? slides.length - 1 : currentIndex - 1
    );
  };

  const goNext = () => {
    setCurrentIndex(
      currentIndex === slides.length - 1 ? 0 : currentIndex + 1
    );
  };

  return (
    <div>
      {/* Hero Slideshow */}
      <div style={styles.hero}>
        {/* Left Image */}
        <img
          src={slides[currentIndex].imageLeft}
          alt="Left Slide"
          style={styles.image}
        />

        {/* Right Image */}
        <img
          src={slides[currentIndex].imageRight}
          alt="Right Slide"
          style={styles.image}
        />

        {/* Caption */}
        <div style={styles.text}>{slides[currentIndex].caption}</div>

        {/* Buttons */}
        <button
          style={{ ...styles.button, ...styles.leftBtn }}
          onClick={goPrev}
        >
          ‹
        </button>
        <button
          style={{ ...styles.button, ...styles.rightBtn }}
          onClick={goNext}
        >
          ›
        </button>
      </div>

      {/* Info Section */}
      <InfoSection />
      <InfoSections/>

      {/* Footer */}
      <Footer />
    </div>
  );
}


function InfoSections() {
  const styles = {
    container: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "50px 80px",
      backgroundColor: "#fff",
    },
    textContainer: {
      flex: 1,
      paddingRight: "40px",
    },
    heading: {
      fontSize: "32px",
      fontWeight: "bold",
      color: "#222",
      marginBottom: "20px",
    },
    paragraph: {
      fontSize: "18px",
      lineHeight: "1.6",
      color: "#555",
      marginBottom: "20px",
    },
    readMore: {
      fontSize: "16px",
      color: "#007bff",
      cursor: "pointer",
      textDecoration: "underline",
    },
    imageContainer: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
      gap: "30px",
    },
    image: {
      width: "220px",
      height: "auto",
    },
  };

  return (
    <div style={styles.container}>
      {/* Left Side: Text */}
      <div style={styles.textContainer}>
        <h2 style={styles.heading}>
          Pregnancy AI Assistant
        </h2>
        <p style={styles.paragraph}>
          Our app. "PregAI", is built using a machine Learning Model After analyzing and comparing three models -- Gradient Boosting, Logistic Regression and Decision Tree- We chose to use 
          Gradient Boosting due to its sperior performance. It analyzes medicial data and predicts thehealth status of the fetus. The model has an accuracy of 94.4% reliably predicting the health status of the fetus.
          

        </p>
        <span style={styles.readMore}>Explore the app</span>
      </div>

      {/* Right Side: Images */}
      <div style={styles.imageContainer}>
        <img src={DoctorImage1} alt="Doctor" style={styles.image} />
        <img src={MotherImage2} alt="Mother" style={styles.image} />
      </div>
    </div>
  );
}
// ================= Info Section =================
function InfoSection() {
  const styles = {
    container: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "50px 80px",
      backgroundColor: "#fff",
    },
    textContainer: {
      flex: 1,
      paddingRight: "40px",
    },
    heading: {
      fontSize: "32px",
      fontWeight: "bold",
      color: "#222",
      marginBottom: "20px",
    },
    paragraph: {
      fontSize: "18px",
      lineHeight: "1.6",
      color: "#555",
      marginBottom: "20px",
    },
    readMore: {
      fontSize: "16px",
      color: "#007bff",
      cursor: "pointer",
      textDecoration: "underline",
    },
    imageContainer: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
      gap: "30px",
    },
    image: {
      width: "220px",
      height: "auto",
    },
  };

  return (
    <div style={styles.container}>
      {/* Left Side: Text */}
      <div style={styles.textContainer}>
        <h2 style={styles.heading}>
          Your health and your baby's health matter
        </h2>
        <p style={styles.paragraph}>
          Monitoring fetal health is crucial for a safe and healthy pregnancy.
          With PregAI, our advanced AI-powered system we offer personalized
          predictions to keep you informed about your baby's condition, helping
          you stay prepared and reassured throughout your pregnancy.
        </p>
        <span style={styles.readMore}>Read more</span>
      </div>

      {/* Right Side: Images */}
      <div style={styles.imageContainer}>
        <img src={DoctorImage} alt="Doctor" style={styles.image} />
        <img src={MotherImage} alt="Mother" style={styles.image} />
      </div>
    </div>
  );
}

// ================= Footer =================
function Footer() {
  const styles = {
    footer: {
      background: "linear-gradient(135deg, #222, #000)",
      color: "#fff",
      padding: "40px 80px",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
    },
    column: {
      flex: "1",
      minWidth: "180px",
      marginBottom: "20px",
    },
    heading: {
      fontSize: "18px",
      fontWeight: "bold",
      marginBottom: "15px",
      borderBottom: "2px solid #f8b500",
      display: "inline-block",
      paddingBottom: "5px",
    },
    link: {
      display: "block",
      fontSize: "15px",
      color: "#ddd",
      marginBottom: "10px",
      textDecoration: "none",
      transition: "color 0.3s",
    },
    linkHover: {
      color: "#f8b500",
    },
    bottom: {
      textAlign: "center",
      marginTop: "30px",
      borderTop: "1px solid #444",
      paddingTop: "15px",
      fontSize: "14px",
      color: "#aaa",
      width: "100%",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.column}>
        <h3 style={styles.heading}>Project</h3>
        <a href="#" style={styles.link}>Overview</a>
        <a href="#" style={styles.link}>Features</a>
        <a href="#" style={styles.link}>AI Models</a>
      </div>

      <div style={styles.column}>
        <h3 style={styles.heading}>Authentication</h3>
        <a href="#" style={styles.link}>Login</a>
        <a href="#" style={styles.link}>Register</a>
      </div>

      <div style={styles.column}>
        <h3 style={styles.heading}>Navigation</h3>
        <a href="#" style={styles.link}>Home</a>
        <a href="#" style={styles.link}>Health</a>
        <a href="#" style={styles.link}>Result</a>
      </div>

      <div style={styles.column}>
        <h3 style={styles.heading}>More</h3>
        <a href="#" style={styles.link}>ChatBot</a>
        <a href="#" style={styles.link}>Predict Brain Tumor</a>
        <a href="#" style={styles.link}>Predict fetal Health</a>
      </div>

      <div style={styles.bottom}>
        © 2025 PregAI. All rights reserved.
      </div>
    </footer>
  );
}

export default Home;
