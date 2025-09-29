import { useEffect, useState } from "react";

export default function MessageList() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // TODO: fetch from Supabase
    setMessages([
      { id: 1, content: "We registered new products today.", sender: "Abebe" },
      {
        id: 2,
        content: "We sold bulls to Wakan Restaurant.",
        sender: "Kebede",
      },
    ]);
  }, []);

  return (
    <div className="list">
      {messages.map((m) => (
        <div key={m.id} className="card">
          <p>{m.content}</p>
          <small>From: {m.sender}</small>
        </div>
      ))}
    </div>
  );
}
