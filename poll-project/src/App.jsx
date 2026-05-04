import { useState, useEffect } from "react";
import PollList from "./components/PollList";

export default function App() {
  const [options, setOptions] = useState(() => {
    const saved = localStorage.getItem("poll-options");
    return saved ? JSON.parse(saved) : [];
  });

  const [hasVoted, setHasVoted] = useState(() => {
    return localStorage.getItem("has-voted") === "true";
  });

  useEffect(() => {
    localStorage.setItem("poll-options", JSON.stringify(options));
  }, [options]);

  useEffect(() => {
    localStorage.setItem("has-voted", hasVoted);
  }, [hasVoted]);

  const addOption = (text) => {
    if (!text.trim()) return;
    setOptions([...options, { id: Date.now(), text, votes: 0 }]);
  };

  const vote = (id) => {
    if (hasVoted) return;
    const updated = options.map((opt) =>
      opt.id === id ? { ...opt, votes: opt.votes + 1 } : opt
    );
    setOptions(updated);
    setHasVoted(true);
  };

  const resetVotes = () => {
    const reset = options.map((opt) => ({ ...opt, votes: 0 }));
    setOptions(reset);
    setHasVoted(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Voting Poll App
      </h1>

      <PollForm addOption={addOption} />

      <PollList options={options} vote={vote} hasVoted={hasVoted} />

      <button
        onClick={resetVotes}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Reset Votes
      </button>
    </div>
  );
}