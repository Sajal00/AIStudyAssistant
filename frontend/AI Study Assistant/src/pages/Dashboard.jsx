import { useState } from "react";
import { uploadPDF, askQuestion } from "../services/api";

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [query, setQuery] = useState("");
  const [chat, setChat] = useState([]);

  // NEW STATES
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Upload PDF
  const handleUpload = async () => {
    if (!file) return alert("Select a PDF first");

    try {
      setLoading(true);
      setSuccessMsg("");
      setErrorMsg("");

      const res = await uploadPDF(file);

      setSuccessMsg(`✅ Uploaded: ${res.filename}`);
    } catch (err) {
      setErrorMsg("❌ Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Ask question
  const handleAsk = async () => {
    if (!query) return;

    const userMsg = { role: "user", text: query };
    setChat((prev) => [...prev, userMsg]);

    try {
      setLoading(true);
      setErrorMsg("");

      const res = await askQuestion(query);

      const botMsg = {
        role: "bot",
        text: res.answer || "No response",
      };

      setChat((prev) => [...prev, botMsg]);
    } catch (err) {
      setErrorMsg("❌ Failed to get answer");
    } finally {
      setLoading(false);
      setQuery("");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* LEFT PANEL - UPLOAD */}
      <div style={{ width: "30%", padding: 20, borderRight: "1px solid #ddd" }}>
        <h2>Upload PDF</h2>

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={handleUpload} style={{ marginTop: 10 }}>
          Upload
        </button>

        {/* SUCCESS MESSAGE */}
        {successMsg && (
          <div style={{ marginTop: 10, color: "green" }}>{successMsg}</div>
        )}

        {/* ERROR MESSAGE */}
        {errorMsg && (
          <div style={{ marginTop: 10, color: "red" }}>{errorMsg}</div>
        )}

        {/* LOADER */}
        {loading && (
          <div style={{ marginTop: 10, color: "blue" }}>⏳ Processing...</div>
        )}
      </div>

      {/* RIGHT PANEL - CHAT */}
      <div style={{ width: "70%", padding: 20 }}>
        <h2>Chat</h2>

        <div
          style={{
            height: "70vh",
            overflowY: "auto",
            border: "1px solid #ccc",
            padding: 10,
          }}
        >
          {chat.map((msg, i) => (
            <div key={i} style={{ margin: "10px 0" }}>
              <b>{msg.role}:</b> {msg.text}
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div style={{ marginTop: 10 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask something..."
            style={{ width: "80%", padding: 8 }}
          />

          <button onClick={handleAsk} style={{ padding: 8 }}>
            Send
          </button>
        </div>

        {/* CHAT LOADER (optional, for better UX) */}
        {loading && (
          <div style={{ marginTop: 10, color: "blue" }}>🤖 Thinking...</div>
        )}
      </div>
    </div>
  );
}
