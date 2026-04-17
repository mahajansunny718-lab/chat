import { useState } from "react";

function Home({ startChat }) {
  const [interest, setInterest] = useState("");

  return (
    <div className="home">
      <h2>Anonymous Chat</h2>

      <input
        placeholder="Enter interest (coding, music...)"
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
      />

      <br />

      <button onClick={() => startChat(interest)}>
        Start Chat
      </button>
    </div>
  );
}

export default Home;