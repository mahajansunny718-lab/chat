import { useState } from "react";
import Home from "./Home";

import Chat from "./Chat";
import "./app.css";

function App() {
  const [start, setStart] = useState(false);
  const [interest, setInterest] = useState("");

  function handleStart(int) {
    setInterest(int);
    setStart(true);
  }
  return (
    <div>
      {!start ? (
        <Home startChat={handleStart} />
      ) : (
        <Chat interest={interest} goBack={() => setStart(false)} />
      )}
    </div>
  );
}


export default App;