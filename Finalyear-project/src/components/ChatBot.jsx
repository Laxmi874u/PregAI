import React, { useState, useEffect, useRef } from "react";

const ChatBot = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  // ✅ FIXED FUNCTION
  const sendMessage = async () => {
    if (!message.trim()) return;

    setChat(prev => [...prev, { sender: "user", text: message }]);
    setMessage("");

    const res = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: message }),
    });

    const data = await res.json();
    setChat(prev => [...prev, { sender: "bot", text: data.answer }]);
  };

  const startVoice = () => {
    const rec = new window.webkitSpeechRecognition();
    rec.lang = "en-IN";
    rec.start();
    rec.onresult = e => setMessage(e.results[0][0].transcript);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h3 style={styles.title}>🤱 Pregnancy Care AI</h3>

        <div style={styles.chatBox}>
          {chat.map((c, i) => (
            <div key={i} style={c.sender === "user" ? styles.user : styles.bot}>
              {c.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div style={styles.inputBox}>
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Ask pregnancy question..."
            style={styles.input}
          />

          <button onClick={sendMessage} style={styles.sendBtn}>
  ➤
</button>

<button onClick={startVoice} style={styles.micBtn}>
  🎙
</button>

        </div>

        <button
          style={styles.doctorBtn}
          onClick={() => alert("Doctor will contact you soon")}
        >
          👩‍⚕️ Connect Doctor
        </button>

        <p style={styles.footer}>
          ⚠️ General guidance only
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    width: "100vw",
    height: "100vh",
    background: "linear-gradient(135deg,#fbc2eb,#a6c1ee)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  /* 🔽 CHATBOT SIZE REDUCED */
  card: {
    width: "420px",
    height: "450px",
    background: "rgba(255,255,255,0.95)",
    borderRadius: "18px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
  },

  title: {
    textAlign: "center",
    color: "#7c3aed",
    marginBottom: "6px",
  },

  chatBox: {
    flex: 1,
    overflowY: "auto",
    padding: "8px",
    background: "#f9fafb",
    borderRadius: "12px",
  },

  user: {
    background: "#2563eb",
    color: "#fff",
    padding: "8px 10px",
    borderRadius: "14px",
    margin: "6px",
    marginLeft: "auto",
    maxWidth: "70%",
    fontSize: "14px",
  },

  bot: {
    background: "#10b981",
    color: "#fff",
    padding: "8px 10px",
    borderRadius: "14px",
    margin: "6px",
    maxWidth: "70%",
    fontSize: "14px",
  },

  inputBox: {
    display: "flex",
    gap: "6px",
    marginTop: "8px",
    alignItems: "center",
  },

  input: {
    flex: 1,
    padding: "8px 12px",
    borderRadius: "20px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

 sendBtn: {
  background: "linear-gradient(135deg,#7c3aed,#6366f1)",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  width: "36px",
  height: "36px",
  fontSize: "18px",
  fontWeight: "bold",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
},

micBtn: {
  background: "linear-gradient(135deg,#22c55e,#16a34a)",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  width: "36px",
  height: "36px",
  fontSize: "18px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
},


  doctorBtn: {
    marginTop: "8px",
    padding: "8px",
    borderRadius: "10px",
    background: "#fb7185",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
  },

  footer: {
    fontSize: "10px",
    textAlign: "center",
    marginTop: "6px",
  },
};

export default ChatBot;
