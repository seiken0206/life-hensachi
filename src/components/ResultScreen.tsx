"use client";

import { DiagnosisResult } from "@/lib/diagnosis";
import { CharacterSVG } from "./CharacterSVG";

type ResultScreenProps = {
  result: DiagnosisResult;
  onRetry: () => void;
};

export function ResultScreen({ result, onRetry }: ResultScreenProps) {
  const { hensachi, type } = result;

  const shareText = `🎯 AI人生偏差値診断の結果\n\n偏差値: ${hensachi}\nタイプ: ${type.emoji} ${type.name}\n\n「${type.comment}」\n\n#AI人生偏差値診断 #${type.name}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "AI人生偏差値診断の結果",
        text: shareText,
      });
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        alert("結果をコピーしました！");
      });
    }
  };

  const hensachiColor =
    hensachi >= 65
      ? "#FFD700"
      : hensachi >= 55
      ? "#3b82f6"
      : hensachi >= 45
      ? "#4ECDC4"
      : "#A78BFA";

  return (
    <div className="min-h-dvh flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-md flex flex-col gap-5">

        {/* Header badge */}
        <div className="animate-fade-in-up delay-100 text-center">
          <span className="badge">✦ 診断結果</span>
        </div>

        {/* Main result card */}
        <div
          className={`animate-fade-in-up delay-200 glass-card rounded-3xl overflow-hidden`}
          style={{ border: `1px solid ${type.color}30` }}
        >
          {/* Gradient header */}
          <div
            className={`bg-gradient-to-br ${type.bgGradient} p-6 flex flex-col items-center gap-4`}
            style={{
              borderBottom: `1px solid ${type.color}20`,
            }}
          >
            {/* Hensachi */}
            <div className="text-center">
              <p className="text-xs tracking-widest uppercase mb-1" style={{ color: type.color, opacity: 0.8 }}>
                人生偏差値
              </p>
              <div
                className="animate-number hensachi-number"
                style={{
                  fontSize: "5rem",
                  background: `linear-gradient(135deg, #fff 0%, ${type.color} 60%, ${type.accentColor} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                  textShadow: "none",
                }}
              >
                {hensachi}
              </div>
            </div>

            {/* Character */}
            <div
              className="character-container"
              style={{ "--char-glow": `${type.color}66` } as React.CSSProperties}
            >
              <CharacterSVG type={type.character} color={type.color} />
            </div>

            {/* Type name */}
            <div className="text-center">
              <div className="text-3xl mb-1">{type.emoji}</div>
              <h2
                className="text-2xl font-black tracking-tight"
                style={{ color: type.color }}
              >
                {type.name}
              </h2>
              <p className="text-sm mt-1 font-medium" style={{ color: "rgba(240,244,255,0.7)" }}>
                {type.tagline}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="p-5">
            <p className="text-sm leading-relaxed" style={{ color: "rgba(176, 196, 224, 0.9)" }}>
              {type.description}
            </p>
          </div>
        </div>

        {/* Strengths */}
        <div className="animate-fade-in-up delay-300 glass-card rounded-3xl p-5">
          <h3 className="text-xs tracking-widest uppercase font-bold mb-4" style={{ color: type.color }}>
            ✦ あなたの強み
          </h3>
          <div className="flex flex-col gap-2">
            {type.strengths.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl p-3"
                style={{ background: `${type.color}10`, border: `1px solid ${type.color}20` }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: type.color, color: "white" }}
                >
                  {i + 1}
                </div>
                <span className="text-sm font-medium" style={{ color: "#f0f4ff" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Growth */}
        <div className="animate-fade-in-up delay-400 glass-card rounded-3xl p-5">
          <h3 className="text-xs tracking-widest uppercase font-bold mb-4" style={{ color: "#8ba4c0" }}>
            ◈ 今後の伸びしろ
          </h3>
          <div className="flex flex-col gap-2">
            {type.growth.map((g, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl p-3"
                style={{ background: "rgba(99, 179, 237, 0.05)", border: "1px solid rgba(99, 179, 237, 0.1)" }}
              >
                <span className="text-base flex-shrink-0">→</span>
                <span className="text-sm" style={{ color: "rgba(176, 196, 224, 0.85)" }}>{g}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div
          className="animate-fade-in-up delay-500 rounded-3xl p-5 text-center"
          style={{
            background: `linear-gradient(135deg, ${type.color}15, ${type.accentColor}10)`,
            border: `1px solid ${type.color}30`,
          }}
        >
          <p className="text-xs tracking-widest uppercase mb-3" style={{ color: type.color }}>
            ✦ 一言コメント
          </p>
          <p
            className="text-base font-bold leading-relaxed"
            style={{ color: "#f0f4ff" }}
          >
            「{type.comment}」
          </p>
        </div>

        {/* Actions */}
        <div className="animate-fade-in-up delay-600 flex flex-col gap-3">
          <button
            onClick={handleShare}
            className="w-full py-4 rounded-2xl font-bold text-base tracking-wide flex items-center justify-center gap-2"
            style={{
              background: `linear-gradient(135deg, ${type.color}, ${type.accentColor})`,
              color: "white",
              boxShadow: `0 0 20px ${type.color}40, 0 4px 15px rgba(0,0,0,0.4)`,
              border: "none",
            }}
          >
            <span>📤</span>
            結果をシェアする
          </button>

          <button
            onClick={onRetry}
            className="w-full py-4 rounded-2xl font-medium text-base glass-card"
            style={{
              color: "#93c5fd",
              border: "1px solid rgba(99, 179, 237, 0.2)",
            }}
          >
            もう一度診断する
          </button>
        </div>

        {/* Footer */}
        <p
          className="text-center text-xs pb-4 animate-fade-in-up delay-700"
          style={{ color: "rgba(139, 164, 192, 0.4)" }}
        >
          AI人生偏差値診断 © 2025
        </p>

      </div>
    </div>
  );
}
