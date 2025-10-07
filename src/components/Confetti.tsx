"use client";

import { useEffect, useState } from "react";

interface ConfettiPiece {
  id: number;
  left: number;
  animationDelay: number;
  backgroundColor: string;
}

export default function Confetti() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    // Generate confetti pieces
    const pieces: ConfettiPiece[] = [];
    const colors = [
      "#FF6B9D", // Pink
      "#C44569", // Dark Pink
      "#A8E6CF", // Mint
      "#FFD93D", // Yellow
      "#6BCF7F", // Green
      "#95E1D3", // Teal
      "#F38181", // Coral
      "#AA96DA", // Purple
      "#FCBAD3", // Light Pink
      "#A8D8EA", // Light Blue
      "#FFB6B9", // Peach
      "#FEC8D8", // Blush
    ];

    for (let i = 0; i < 50; i++) {
      pieces.push({
        id: i,
        left: Math.random() * 100,
        animationDelay: Math.random() * 0.5,
        backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    setConfetti(pieces);

    // Clean up after animation completes
    const timer = setTimeout(() => {
      setConfetti([]);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (confetti.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute top-0 w-3 h-3 animate-confetti-fall"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.animationDelay}s`,
            backgroundColor: piece.backgroundColor,
          }}
        />
      ))}
    </div>
  );
}
