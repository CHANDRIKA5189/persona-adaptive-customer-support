import React, { useState } from "react";

function Chat() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setChatHistory([...chatHistory, { sender: "user", text: message }]);

    try {
      const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();

      setChatHistory((prev) => [
        ...prev,
        { sender: "bot", text: data.reply },
      ]);
    } catch (error) {
      setChatHistory((prev) => [
        ...prev,
        { sender: "bot", text: " Server connection error. Please try again." },
      ]);
    }

    setMessage("");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(to right, #a8c0ff, #3f2b96)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          width: "420px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(90deg, #3f2b96, #a8c0ff)",
            color: "#fff",
            textAlign: "center",
            padding: "16px 0",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.4rem" }}>
            💬 Persona Support Assistant
          </h2>
          <p style={{ margin: "5px 0", fontSize: "0.85rem", opacity: 0.9 }}>
            Always here to help you!
          </p>
        </div>

        {/* Chat Body */}
        <div
          style={{
            height: "420px",
            overflowY: "auto",
            padding: "15px",
            backgroundColor: "#f7f8fc",
          }}
        >
          {chatHistory.map((msg, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent:
                  msg.sender === "user" ? "flex-end" : "flex-start",
                marginBottom: "10px",
              }}
            >
              <div
                style={{
                  backgroundColor:
                    msg.sender === "user" ? "#3f2b96" : "#e5e5ea",
                  color: msg.sender === "user" ? "#fff" : "#000",
                  padding: "10px 14px",
                  borderRadius: "18px",
                  maxWidth: "75%",
                  fontSize: "0.95rem",
                  wordWrap: "break-word",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div
          style={{
            display: "flex",
            borderTop: "1px solid #ddd",
            padding: "10px",
            backgroundColor: "#fafafa",
          }}
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "20px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "0.95rem",
            }}
          />
          <button
            onClick={sendMessage}
            style={{
              marginLeft: "10px",
              padding: "10px 18px",
              backgroundColor: "#3f2b96",
              color: "#fff",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#5a45b5")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#3f2b96")}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chat;
