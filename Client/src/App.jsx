import React, { useState } from "react"; // You can remove useEffect from the import too

function App() {
  const [message, setMessage] = useState("");

  const fetchMessage = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/message`);
      const data = await res.json();
      setMessage(data.message);
    } catch (error) {
      console.error("Error fetching message:", error);
    }
  };

  // 👇 The useEffect block that was here has been deleted!

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Hello From client side</h1>
      <button onClick={fetchMessage}>Get Message</button>
      <p>{message}</p>
    </div>
  );
}

export default App;