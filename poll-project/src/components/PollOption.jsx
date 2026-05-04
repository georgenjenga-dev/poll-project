export default function PollOption({ option, vote, hasVoted, totalVotes }) {
  const percentage = totalVotes
    ? ((option.votes / totalVotes) * 100).toFixed(1)
    : 0;

  return (
    <div className="mb-4 p-4 bg-white rounded shadow">
      <div className="flex justify-between mb-2">
        <span className="font-semibold">{option.text}</span>
        <span>{option.votes} votes</span>
      </div>

      <div className="w-full bg-gray-200 rounded h-4 mb-2">
        <div
          className="bg-green-500 h-4 rounded"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <button
        onClick={() => vote(option.id)}
        disabled={hasVoted}
        className={`w-full py-2 rounded text-white ${
          hasVoted ? "bg-gray-400" : "bg-green-500 hover:bg-green-600"
        }`}
      >
        Vote ({percentage}%)
      </button>
    </div>
  );
}
