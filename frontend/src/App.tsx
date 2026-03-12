import { useState } from "react";
import apiClient from "./api/apiClient";
import "./App.css";

interface TextResponse {
  data: {
    message: string;
    resultString: string;
  };
}

function App() {
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    setMessage(null);

    try {
      // sending request to the backend
      const response = await apiClient.post<TextResponse>("/process-text", {
        string: inputText,
      });

      setMessage(response.data.data.message);
      setResult(response.data.data.resultString);
    } catch (err: any) {
      console.error(err);
      setError(
        err.response?.data?.error ||
          err.error ||
          "An error occurred while connecting to the server",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Text Processor</h1>
        <p>Remove extra spaces from your string of characters.</p>

        <form onSubmit={handleSubmit} className="form">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter your text here..."
            rows={5}
            required
            className="input-textarea"
          />

          <button type="submit" disabled={isLoading} className="submit-btn">
            {isLoading ? "Processing..." : "Remove Spaces"}
          </button>
        </form>

        {error && (
          <div className="error-message">
            <p>
              <strong>Error:</strong> {error}
            </p>
          </div>
        )}

        {result !== null && (
          <div className="result-container">
            {message && <div className="message-badge">{message}</div>}
            <div className="result-header">Result:</div>
            <div className="result-box">
              <pre>{result}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
