import { useState } from "react";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

export default function ChatAssistant({ data }) {

  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const [loading, setLoading] = useState(false);

  const askAI = async () => {

    if (!question) return;

    setLoading(true);

    try {

      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
      });

      const prompt = `
      You are a property tax analytics assistant.

      Dataset:
      ${JSON.stringify(data.slice(0, 50))}

      User Question:
      ${question}
      `;

      const result =
        await model.generateContent(prompt);

      const response = result.response;

      const text = response.text();

      setAnswer(text);

    } catch (error) {

      console.error(error);

      setAnswer("AI failed to respond.");

    }

    setLoading(false);
  };

  return (
    <div className="bg-[#1e293b] rounded-3xl p-6 shadow-xl">

      <h2 className="text-2xl font-bold mb-6 text-white">
        AI Assistant
      </h2>

      <div className="flex gap-4">

        <input
          type="text"
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          placeholder="Ask AI about your data..."
          className="
          flex-1
          bg-[#0f172a]
          border
          border-gray-700
          rounded-2xl
          px-5
          py-4
          text-white
          outline-none
          "
        />

        <button
          onClick={askAI}
          className="
          bg-blue-500
          hover:bg-blue-600
          px-8
          rounded-2xl
          font-semibold
          transition
          text-white
          "
        >
          Ask
        </button>

      </div>

      {loading && (
        <p className="mt-4 text-gray-400">
          Thinking...
        </p>
      )}

      {answer && (
        <div className="mt-6 bg-[#0f172a] p-5 rounded-2xl text-gray-300 whitespace-pre-wrap">
          {answer}
        </div>
      )}

    </div>
  );
}