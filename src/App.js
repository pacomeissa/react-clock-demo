import React, { useState, useEffect } from "react";

function App() {
  const [localTime, setLocalTime] = useState(new Date());
  const [serverTime, setServerTime] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setLocalTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchServerTime = () => {
      fetch("/api/time.json")
        .then(res => res.json())
        .then(data => setServerTime(new Date(data.time)))
        .catch(console.error);
    };
    fetchServerTime();
    const interval = setInterval(fetchServerTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React Clock Demo</h1>
      <p><strong>Local Time:</strong> {localTime.toLocaleTimeString()}</p>
      <p><strong>Server Time:</strong> {serverTime ? serverTime.toLocaleTimeString() : "Loading..."}</p>
    </div>
  );
}

export default App;
