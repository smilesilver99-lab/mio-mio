import { useMemo } from "react";

const ConfettiHearts = ({ count = 30 }: { count?: number }) => {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 22,
        duration: 3 + Math.random() * 5,
        delay: Math.random() * 3,
      })),
    [count]
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute animate-confetti"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          💙
        </span>
      ))}
    </div>
  );
};

export default ConfettiHearts;
