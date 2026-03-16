import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI人生偏差値診断 | あなたの現在地を3分で可視化",
  description:
    "10個の質問に答えるだけで、あなたの人生偏差値とタイプがわかります。MBTIのような診断体験で、自分の強みと伸びしろを発見しよう。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <div className="stars-bg" />
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
