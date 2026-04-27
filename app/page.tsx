"use client";

import { useState, useRef, useEffect } from "react";

export default function HaikuPage() {
  const [topic, setTopic] = useState("");
  const [haiku, setHaiku] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [revealed, setRevealed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  async function generate() {
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setHaiku([]);
    setRevealed(false);

    try {
      const res = await fetch("/api/haiku", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setHaiku(data.lines);
      setTimeout(() => setRevealed(true), 100);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Нещо се обърка.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0e0c0a] flex flex-col items-center justify-center px-6 py-16 font-sans overflow-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[10%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[5%] w-[400px] h-[400px] rounded-full bg-[#8ba888]/5 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-xl flex flex-col items-center gap-12">
        <div className="text-center flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="block w-8 h-px bg-[#c8a97e]/50" />
            <span className="text-[#c8a97e]/60 text-xs tracking-[0.3em] uppercase font-light">俳句</span>
            <span className="block w-8 h-px bg-[#c8a97e]/50" />
          </div>
          <h1 className="text-5xl md:text-6xl font-light text-[#e8dcc8] leading-none tracking-[-0.02em] playfair">
            Хайку
          </h1>
          <p className="text-[#8a7a68] text-sm tracking-wide font-light mt-1">
            Задай тема · получи стихотворение
          </p>
        </div>

        <div className="w-full flex flex-col gap-4">
          <input
            ref={inputRef}
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generate()}
            placeholder="напр. есен, море, самота, надежда…"
            className="w-full bg-transparent border border-[#3a3028] px-6 py-4 text-[#e8dcc8] placeholder-[#5a4e42] text-base tracking-wide outline-none transition-all duration-300 focus:border-[#c8a97e]/50 cormorant"
            disabled={loading}
          />

          <button
            onClick={generate}
            disabled={loading || !topic.trim()}
            className="w-full py-4 px-8 font-medium tracking-[0.15em] uppercase text-sm transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed text-[#0e0c0a]"
            style={{ background: "linear-gradient(135deg, #c8a97e, #b89468)" }}
          >
            {loading ? "Пиша стихотворение…" : "Генерирай"}
          </button>
        </div>

        {error && (
          <div className="text-[#c87e7e] text-sm text-center border border-[#c87e7e]/20 px-6 py-3 w-full">
            {error}
          </div>
        )}

        {haiku.length > 0 && (
          <div
            className="w-full flex flex-col items-center"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="block h-px w-12 bg-gradient-to-r from-transparent to-[#c8a97e]/40" />
              <span className="text-[#c8a97e]/30 text-xs">✦</span>
              <span className="block h-px w-12 bg-gradient-to-l from-transparent to-[#c8a97e]/40" />
            </div>

            <div className="flex flex-col items-center gap-5">
              {haiku.map((line, i) => (
                <p
                  key={i}
                  className="text-[#e8dcc8] text-2xl md:text-3xl font-light text-center playfair"
                  style={{
                    opacity: revealed ? 1 : 0,
                    transform: revealed ? "translateY(0)" : "translateY(10px)",
                    transition: `opacity 0.6s ease ${0.2 + i * 0.2}s, transform 0.6s ease ${0.2 + i * 0.2}s`,
                  }}
                >
                  {line}
                </p>
              ))}
            </div>

            <p className="text-[#5a4e42] text-xs tracking-[0.25em] uppercase mt-10">
              тема: {topic}
            </p>
          </div>
        )}

        <div className="text-center text-[#3a3028] text-xs tracking-widest">五・七・五</div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400&family=Cormorant+Garamond:wght@300;400&display=swap');
        .playfair { font-family: 'Playfair Display', Georgia, serif; }
        .cormorant { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 1.1rem; }
      `}</style>
    </main>
  );
}
