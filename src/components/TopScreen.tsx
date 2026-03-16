"use client";

type TopScreenProps = {
  onStart: () => void;
};

export function TopScreen({ onStart }: TopScreenProps) {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md flex flex-col items-center gap-8">

        {/* Badge */}
        <div className="animate-fade-in-up delay-100">
          <span className="badge text-xs tracking-widest uppercase">
            ✦ AI Powered Diagnosis
          </span>
        </div>

        {/* Title block */}
        <div className="animate-fade-in-up delay-200 text-center">
          <h1
            className="text-4xl font-black tracking-tight leading-tight mb-3"
            style={{
              fontFamily: "'Zen Kaku Gothic New', sans-serif",
              background: "linear-gradient(135deg, #ffffff 0%, #93c5fd 50%, #06b6d4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            AI人生
            <br />
            偏差値診断
          </h1>
          <p className="text-blue-200 text-base font-medium tracking-wide">
            あなたの現在地を3分で可視化
          </p>
        </div>

        {/* Hero card */}
        <div
          className="animate-fade-in-up delay-300 glass-card rounded-3xl p-6 w-full text-center"
          style={{ border: "1px solid rgba(99, 179, 237, 0.2)" }}
        >
          {/* Illustration */}
          <div className="flex justify-center mb-5">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center text-5xl"
              style={{
                background: "radial-gradient(circle, rgba(59,130,246,0.2), rgba(6,182,212,0.1))",
                border: "1px solid rgba(99, 179, 237, 0.2)",
                boxShadow: "0 0 30px rgba(59, 130, 246, 0.2)",
              }}
            >
              🧭
            </div>
          </div>

          <p
            className="text-sm leading-relaxed"
            style={{ color: "rgba(176, 196, 224, 0.9)" }}
          >
            10個の質問に答えるだけで、
            <br />
            あなたの人生偏差値とタイプがわかります
          </p>
        </div>

        {/* Features */}
        <div className="animate-fade-in-up delay-400 flex gap-3 w-full">
          {[
            { icon: "⚡", label: "3分で診断" },
            { icon: "🎁", label: "無料" },
            { icon: "📱", label: "スマホ対応" },
          ].map((f) => (
            <div
              key={f.label}
              className="flex-1 glass-card rounded-2xl py-3 flex flex-col items-center gap-1.5"
            >
              <span className="text-xl">{f.icon}</span>
              <span className="text-xs font-medium" style={{ color: "#93c5fd" }}>
                {f.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="animate-fade-in-up delay-500 w-full">
          <button
            onClick={onStart}
            className="btn-primary w-full py-4 rounded-2xl text-white font-bold text-lg tracking-wide"
            style={{ letterSpacing: "0.05em" }}
          >
            無料で診断する →
          </button>
          <p
            className="text-center text-xs mt-3"
            style={{ color: "rgba(139, 164, 192, 0.7)" }}
          >
            登録不要・無料でご利用いただけます
          </p>
        </div>

        {/* Type previews */}
        <div className="animate-fade-in-up delay-600 w-full">
          <p
            className="text-center text-xs mb-3 tracking-widest uppercase"
            style={{ color: "rgba(139, 164, 192, 0.6)" }}
          >
            診断タイプ一覧（全8タイプ）
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { emoji: "🚀", name: "開拓者", color: "#FF6B35" },
              { emoji: "🛡️", name: "守護者", color: "#4ECDC4" },
              { emoji: "🔭", name: "探求者", color: "#A78BFA" },
              { emoji: "✨", name: "夢想家", color: "#F472B6" },
              { emoji: "♟️", name: "戦略家", color: "#38BDF8" },
              { emoji: "⚡", name: "実行者", color: "#F59E0B" },
              { emoji: "🤝", name: "共感者", color: "#34D399" },
              { emoji: "💡", name: "革新者", color: "#E879F9" },
            ].map((t) => (
              <div
                key={t.name}
                className="glass-card rounded-xl p-3 flex items-center gap-2"
              >
                <span className="text-base">{t.emoji}</span>
                <span className="text-xs font-medium" style={{ color: t.color }}>
                  {t.name}タイプ
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
