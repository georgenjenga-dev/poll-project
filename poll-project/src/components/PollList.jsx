import PollOption from "./PollOption";

export default function PollList({ options, vote, hasVoted }) {
  const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0);

  return (
    <div className="w-full max-w-md">
      {options.map((opt) => (
        <PollOption
          key={opt.id}
          option={opt}
          vote={vote}
          hasVoted={hasVoted}
          totalVotes={totalVotes}
        />
      ))}
    </div>
  );
}