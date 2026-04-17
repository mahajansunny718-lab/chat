import { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat({ interest, goBack }) {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  const [typing, setTyping] = useState(false);
  const [online, setOnline] = useState(0);

  useEffect(() => {
    socket.emit("join", { interest });
    socket.on("matched", () => {
      alert ("Connected Successfully");
    });

    socket.on("message", (data) => {
      setMessages((prev) => [
        ...prev,
        { text: data.text, from: "Unknown" }
      ]);
    });

    socket.on("typing", () => {
      setTyping(true);
      setTimeout(() => setTyping(false), 1000);
    });

    socket.on("left", () => {
      alert("User disconnected");
    });

    socket.on("online", (count) => {
      setOnline(count);
    });

  }, []);

  function sendMsg() {
    if (msg === "") return;

    socket.emit("message", msg);

    setMessages([
      ...messages,
      { text: msg, from: "me" }
    ]);

    setMsg("");
  }

  function nextUser() {
    socket.emit("next");
    setMessages([]);
  }

  return (
    <div className="chat">
      <h3>Chat</h3>
      <p>Online Users: {online}</p>

      <div className="box">
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.from}:</b> {m.text}
          </p>
        ))}

        {typing && <p>Typing...</p>}
      </div>

      <input
        value={msg}
        onChange={(e) => {
          setMsg(e.target.value);
          socket.emit("typing");
        }}
      />

      <br />

      <button onClick={sendMsg}>Send</button>
      <button onClick={nextUser}>Next</button>
      <button onClick={goBack}>Stop</button>
    </div>
  );
}

export default Chat;