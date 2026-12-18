import { useState } from "react";
import iqraData from "./data/iqra.json";
import { loadProgress, saveLessonStar } from "./utils/storage";

export default function App() {
  const lessons = iqraData.lessons;
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(() => loadProgress());
  const [feedback, setFeedback] = useState("");

  const current = lessons[index];
  const starsCount = Object.keys(progress).length;

  const playAudio = () => {
    setFeedback("");
    const audio = new Audio(current.audio);
    audio.play().catch(() => {
      setFeedback("Fail audio belum ada lagi — letak .mp3 di public/audio/iqra-1/");
    });
  };

  const handleChoice = (choice) => {
    if (choice === current.transliteration) {
      const updated = saveLessonStar(current.id);
      setProgress(updated);
      setFeedback("Mantap! Betul & bintang dah disimpan.");
    } else {
      setFeedback("Cuba dengar lagi sekali.");
    }
  };

  return (
    <main style={{ maxWidth: 460, margin: "2rem auto", padding: "0 1rem", fontFamily: "system-ui" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ fontSize: "1.2rem", margin: 0 }}>{iqraData.title}</h1>
        <span>⭐ {starsCount}/{lessons.length}</span>
      </header>

      <section
        style={{
          marginTop: "1.5rem",
          padding: "2rem",
          borderRadius: 16,
          border: "1px solid #334155",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: "'Amiri', serif", fontSize: "5rem", lineHeight: 1.4 }}>
          {current.arabic}
        </div>

        <button onClick={playAudio} style={{ padding: "0.6rem 1.2rem", borderRadius: 10, cursor: "pointer" }}>
          🔊 Dengar Bacaan
        </button>

        <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", marginTop: "1.25rem" }}>
          {current.choices.map((choice) => (
            <button
              key={choice}
              onClick={() => handleChoice(choice)}
              style={{ padding: "0.6rem 1rem", borderRadius: 10, cursor: "pointer" }}
            >
              {choice}
            </button>
          ))}
        </div>

        {feedback && <p style={{ marginTop: "1rem" }}>{feedback}</p>}
      </section>

      <footer style={{ display: "flex", justifyContent: "space-between", marginTop: "1.25rem" }}>
        <button
          disabled={index === 0}
          onClick={() => {
            setFeedback("");
            setIndex((i) => Math.max(0, i - 1));
          }}
        >
          ← Sebelum
        </button>
        <span>
          Kad {index + 1} / {lessons.length}
        </span>
        <button
          disabled={index === lessons.length - 1}
          onClick={() => {
            setFeedback("");
            setIndex((i) => Math.min(lessons.length - 1, i + 1));
          }}
        >
          Seterusnya →
        </button>
      </footer>
    </main>
  );
}