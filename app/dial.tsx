export default function MatchDial({ score }: { score: number }) {
  const sweep = (score / 100) * 180 - 90;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 120 70"
        className="w-24 h-14 dial"
        style={{ ["--sweep" as string]: `${sweep}deg` }}
      >
        <path
          d="M 10 65 A 50 50 0 0 1 110 65"
          fill="none"
          stroke="#33322E"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 10 65 A 50 50 0 0 1 110 65"
          fill="none"
          stroke="#E8B34A"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${(score / 100) * 157} 157`}
          opacity="0.9"
        />
        <line
          x1="60"
          y1="65"
          x2="60"
          y2="20"
          stroke="#F2EFE9"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="dial-needle"
        />
        <circle cx="60" cy="65" r="4" fill="#F2EFE9" />
      </svg>
      <span className="font-mono text-lg text-paper -mt-1">{score}%</span>
    </div>
  );
}
