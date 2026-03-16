"use client";

import { useState } from "react";
import { TopScreen } from "@/components/TopScreen";
import { QuizScreen } from "@/components/QuizScreen";
import { LoadingScreen } from "@/components/LoadingScreen";
import { ResultScreen } from "@/components/ResultScreen";
import { Choice } from "@/lib/questions";
import { calcDiagnosis, DiagnosisResult } from "@/lib/diagnosis";

type Screen = "top" | "quiz" | "loading" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("top");
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const handleStart = () => {
    setScreen("quiz");
  };

  const handleQuizComplete = (answers: Choice[]) => {
    setScreen("loading");
    // Calculate immediately but show loading animation
    const r = calcDiagnosis(answers);
    setResult(r);
  };

  const handleLoadingComplete = () => {
    setScreen("result");
  };

  const handleRetry = () => {
    setResult(null);
    setScreen("top");
  };

  return (
    <main>
      {screen === "top" && <TopScreen onStart={handleStart} />}
      {screen === "quiz" && <QuizScreen onComplete={handleQuizComplete} />}
      {screen === "loading" && <LoadingScreen onComplete={handleLoadingComplete} />}
      {screen === "result" && result && (
        <ResultScreen result={result} onRetry={handleRetry} />
      )}
    </main>
  );
}
