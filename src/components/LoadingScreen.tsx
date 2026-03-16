"use client";

import { useEffect, useState } from "react";

type LoadingScreenProps = {
  onComplete: () => void;
};

const loadingMessages = [
  "回答データを分析中...",
  "人生偏差値を計算中...",
  "タイプを判定中...",
  "結果を生成中...",
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => Math.min(prev + 1, loadingMessages.length - 1));
    }, 600);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(messageInterval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm flex flex-col items-center gap-8 animate-fade-in">

        {/* Animated orb */}
        <div className="relative w-32 h-32">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(59,130,246,0.3), rgba(6,182,212,0.1))",
              animation: "pulseGlow 2s ease-in-out infinite",
              "--glow": "rgba(59, 130, 246, 0.4)",
            } as React.CSSProperties}
          />
          <div
            className="absolute inset-4 rounded-full flex items-center justify-center text-4xl"
            style={{
              background: "radial-gradient(circle, rgba(59,130,246,0.4), rgba(6,182,212,0.2))",
              border: "1px solid rgba(99, 179, 237, 0.3)",
              boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)",
              animation: "twinkle 1.5s ease-in-out infinite alternate",
            }}
          >
            🧭
          </div>
          {/* Orbit ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: "1px dashed rgba(99, 179, 237, 0.3)",
              animation: "spin 4s linear infinite",
            }}
          />
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>

        {/* Text */}
        <div className="text-center">
          <h2
            className="text-xl font-bold mb-2"
            style={{ color: "#f0f4ff" }}
          >
            診断中...
          </h2>
          <p
            className="text-sm transition-all duration-300"
            style={{ color: "#8ba4c0" }}
          >
            {loadingMessages[messageIndex]}
          </p>
        </div>

        {/* Progress */}
        <div className="w-full">
          <div className="progress-track h-2 w-full">
            <div
              className="progress-fill h-2"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p
            className="text-right text-xs mt-1.5"
            style={{ color: "rgba(139, 164, 192, 0.5)" }}
          >
            {progress}%
          </p>
        </div>

      </div>
    </div>
  );
}
