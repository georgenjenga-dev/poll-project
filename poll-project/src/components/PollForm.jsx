import { useState } from "react";

export default function PollForm({ addOption }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addOption(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 w-full max-w-md">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter poll option"
        className="w-full p-2 border rounded mb-2"
      />
      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
      >
        Add Option
      </button>
    </form>
  );
}
