import { useState } from "react";

function Chat() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    if (!query) return;

    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();
      setAnswer(data.results?.map((r) => r.content).join("\n\n"));
    } catch (error) {
      setAnswer("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Chat</h1>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask a question..."
        style={{ width: "300px", padding: "10px" }}
      />

      <button onClick={handleAsk} style={{ marginLeft: "10px" }}>
        Ask
      </button>

      {loading && <p>Thinking...</p>}

      {answer && (
        <div style={{ marginTop: "20px", whiteSpace: "pre-wrap" }}>
          <h3>Answer:</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default Chat;
