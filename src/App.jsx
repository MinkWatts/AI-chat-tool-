import { useState } from "react";
import "./App.css";
import { URL } from "./constants";

function App() {
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState([]);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  // Call Gemini API
  const askQuestion = async () => {
    if (!question.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: question }],
            },
          ],
        }),
      });

      if (!response.ok) throw new Error("Failed to fetch response");

      const data = await response.json();
      const result =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response received.";

      setAnswer(result);

      // Add question to history
      setHistory((prev) => [...prev, question]);

      setQuestion(""); // clear input
    } catch (error) {
      console.error("Error fetching data:", error);
      setAnswer("Something went wrong. Please check your API.");
    } finally {
      setLoading(false);
    }
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    setAnswer("");
  };

  return (
    <div className="grid grid-cols-5 h-screen text-center bg-black text-white">
      {/* Sidebar */}
      <div className="col-span-1 bg-zinc-900 text-white flex flex-col p-4 border-r border-zinc-700">
        <h2 className="text-lg font-bold mb-3">Search History</h2>
        <div className="flex-1 overflow-y-auto">
          {history.length > 0 ? (
            history.map((item, index) => (
              <p
                key={index}
                className="cursor-pointer p-2 hover:bg-zinc-700 rounded-md text-left"
                onClick={() => setQuestion(item)}
              >
                {item}
              </p>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No history yet.</p>
          )}
        </div>
        {history.length > 0 && (
          <button
            className="bg-red-500 p-2 rounded-lg mt-2 hover:bg-red-600"
            onClick={clearHistory}
          >
            Clear History
          </button>
        )}
      </div>

      {/* Main Content */}
      <div className="col-span-4 p-7">
        <div className="container h-[80%] overflow-y-auto bg-zinc-900 rounded-2xl shadow-md p-4 text-left text-white">
          {loading ? (
            <div className="flex gap-2 text-gray-400">
              <span className="animate-bounce">●</span>
              <span className="animate-bounce delay-200">●</span>
              <span className="animate-bounce delay-400">●</span>
            </div>
          ) : (
            <p className="whitespace-pre-line">{answer}</p>
          )}
        </div>

        {/* Input Box */}
        <div className="bg-zinc-800 p-1 w-1/2 pr-4 text-white m-auto rounded-3xl border border-zinc-700 flex h-16 mt-4">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full h-full p-3 outline-none bg-transparent"
            placeholder="Ask me anything..."
          />
          <button
            onClick={askQuestion}
            className="bg-blue-500 px-4 rounded-xl ml-2 hover:bg-blue-600"
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
