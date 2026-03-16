"use client";

import { useState } from "react";
import { questions, Choice } from "@/lib/questions";

type QuizScreenProps = {
  onComplete: (answers: Choice[]) => void;
};

export function QuizScreen({ onComplete }: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Choice[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleSelect = (choiceIndex: number) => {
    if (isTransitioning) return;
    setSelected(choiceIndex);

    setTimeout(() => {
      const choice = question.choices[choiceIndex];
      const newAnswers = [...answers, choice];

      if (currentIndex < questions.length - 1) {
        setIsTransitioning(true);
        setTimeout(() => {
          setAnswers(newAnswers);
          setCurrentIndex(currentIndex + 1);
          setSelected(null);
          setIsTransitioning(false);
        }, 300);
      } else {
        onComplete(newAnswers);
      }
    }, 400);
  };

  const handleBack = () => {
    if (currentIndex === 0) return;
    setCurrentIndex(currentIndex - 1);
    setAnswers(answers.slice(0, -1));
    setSelected(null);
  };

  const LABELS = ["A", "B", "C", "D"];

  return (
    <div className="min-h-dvh flex flex-col px-4 py-6">
      <div className="w-full max-w-md mx-auto flex flex-col h-full gap-5">

        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-sm transition-opacity"
            style={{
              opacity: currentIndex === 0 ? 0.3 : 1,
              color: "#93c5fd",
              border: "1px solid rgba(99, 179, 237, 0.2)",
            }}
          >
            ←
          </button>

          <div className="flex-1">
            <div className="flex justify-between text-xs mb-1.5" style={{ color: "#8ba4c0" }}>
              <span>Q{currentIndex + 1} / {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-track h-2">
              <div
                className="progress-fill h-2"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question card */}
        <div
          key={currentIndex}
          className="glass-card rounded-3xl p-6"
          style={{
            animation: "fadeInUp 0.4s ease forwards",
            opacity: isTransitioning ? 0 : undefined,
            transition: "opacity 0.3s ease",
          }}
        >
          {/* Question number badge */}
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                color: "white",
              }}
            >
              {currentIndex + 1}
            </div>
            <span className="text-xs tracking-widest uppercase" style={{ color: "#8ba4c0" }}>
              Question
            </span>
          </div>

          <p
            className="text-lg font-bold leading-snug"
            style={{ color: "#f0f4ff" }}
          >
            {question.text}
          </p>
        </div>

        {/* Choices */}
        <div className="flex flex-col gap-3 flex-1">
          {question.choices.map((choice, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={isTransitioning}
              className={`choice-btn rounded-2xl p-4 text-left w-full ${selected === idx ? "selected" : ""}`}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                  style={{
                    background: selected === idx
                      ? "linear-gradient(135deg, #3b82f6, #06b6d4)"
                      : "rgba(99, 179, 237, 0.1)",
                    color: selected === idx ? "white" : "#93c5fd",
                    border: selected === idx ? "none" : "1px solid rgba(99, 179, 237, 0.2)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {LABELS[idx]}
                </div>
                <span
                  className="text-sm leading-relaxed pt-0.5 font-medium"
                  style={{
                    color: selected === idx ? "#f0f4ff" : "rgba(176, 196, 224, 0.9)",
                    transition: "color 0.2s ease",
                  }}
                >
                  {choice.label}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom hint */}
        <p
          className="text-center text-xs pb-2"
          style={{ color: "rgba(139, 164, 192, 0.5)" }}
        >
          選択すると自動で次の問いへ進みます
        </p>

      </div>
    </div>
  );
}
