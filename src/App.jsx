import { useEffect, useRef, useState } from "react";
import iqraData from "./data/iqra.json";
import { loadProgress, saveLessonStar } from "./utils/storage";
import Home from "./components/Home";

function SpeakerIcon({ playing }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M11 5L6 9H3v6h3l5 4V5Zm5.2 2.4a1 1 0 0 1 1.4 0 6.5 6.5 0 0 1 0 9.2 1 1 0 1 1-1.4-1.4 4.5 4.5 0 0 0 0-6.4 1 1 0 0 1 0-1.4Z" />
      {playing && <circle cx="20.5" cy="12" r="1.5" />}
    </svg>
  );
}

function StarBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 text-[#FFC324] shrink-0"
      fill="currentColor"
      style={{ filter: "drop-shadow(0 1.5px 0 rgba(146, 64, 14, 0.45))" }}
      aria-hidden="true"
    >
      <path d="M12 2.4l2.95 6.08 6.7.97-4.85 4.72 1.15 6.67L12 17.36l-5.95 3.15 1.15-6.67-4.85-4.72 6.7-.97L12 2.4Z" />
    </svg>
  );
}

export default function App() {
  const lessons = iqraData.lessons;
  const [view, setView] = useState("home");
  const [activeJilid, setActiveJilid] = useState(1);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(() => loadProgress());
  const [feedback, setFeedback] = useState("");
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const current = lessons[index] || lessons[0];
  const starsCount = Object.keys(progress).length;

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const playAudio = () => {
    setFeedback("");
    stopAudio();

    const audio = new Audio(current.audio);
    audioRef.current = audio;
    setIsPlaying(true);

    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => {
      setIsPlaying(false);
      setFeedback("Fail audio belum ada lagi — letak .mp3 di public/audio/iqra-1/");
    };

    audio.play().catch(() => {
      setIsPlaying(false);
      setFeedback("Fail audio belum ada lagi — letak .mp3 di public/audio/iqra-1/");
    });
  };

  const handleChoice = (choice) => {
    setSelectedChoice(choice);

    if (choice === current.transliteration) {
      const updated = saveLessonStar(current.id);
      setProgress(updated);
      setFeedback("Mantap! Betul & bintang dah disimpan.");
    } else {
      setFeedback("Cuba dengar lagi sekali.");
    }
  };

  const handleStartLesson = (jilidId = 1) => {
    stopAudio();
    setActiveJilid(jilidId);
    setFeedback("");
    setSelectedChoice(null);
    setView("lesson");
  };

  const handleBackHome = () => {
    stopAudio();
    setFeedback("");
    setSelectedChoice(null);
    setView("home");
  };

  const handleLockedClick = (jilid) => {
    setFeedback("");
    alert(`${jilid.title} masih berkunci (Pro). Versi penuh akan dibuka nanti.`);
  };

  if (view === "home") {
    return (
      <Home
        userName="Lio"
        stars={starsCount}
        currentCard={Math.min(index + 1, lessons.length)}
        totalCards={lessons.length}
        onStartLesson={handleStartLesson}
        onLockedClick={handleLockedClick}
      />
    );
  }

  const progressPct = ((index + 1) / Math.max(lessons.length, 1)) * 100;

  return (
    <main
      className="min-h-screen bg-[#F6EDD3] sm:py-6 flex justify-center text-slate-900"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <div className="relative w-full max-w-[430px] min-h-screen sm:min-h-[840px] bg-[#FFFDF4] sm:rounded-[36px] sm:border-[6px] sm:border-slate-900 sm:shadow-2xl overflow-hidden flex flex-col justify-between px-4 py-5">
        <div>
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleBackHome}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border-2 border-[#16A99B]/45 px-3.5 py-2 text-xs font-black text-[#0E8A7D] shadow-[0_3px_0_#CBECE6] hover:bg-[#E8F8F5] active:translate-y-0.5 transition cursor-pointer"
            >
              <span>←</span>
              <span>Kembali ke Home</span>
            </button>

            <span className="rounded-full bg-[#FBF4DF] border border-[#E5CFA3] px-3 py-1.5 text-xs font-extrabold text-slate-900 shadow-[0_2px_0_#E5CFA3]">
              Jilid {activeJilid}
            </span>
          </div>

          {/* Lesson Header Card */}
          <header className="mt-4 rounded-2xl bg-gradient-to-r from-[#FFF8E4] to-[#FBF1D5] border-2 border-[#E7D8B1] px-4 py-3 flex items-center justify-between gap-2 shadow-[0_4px_0_#E5CFA3]">
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-wider text-[#9A6B19]">
                Sesi Latihan
              </p>
              <h1 className="text-sm font-black text-slate-950 m-0 truncate">
                {iqraData.title}
              </h1>
            </div>

            <div className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white border border-amber-300 px-3 py-1 text-xs font-black text-slate-950 shadow-[0_2px_0_#F59E0B]">
              <StarBadgeIcon />
              <span>
                {starsCount}/{lessons.length}
              </span>
            </div>
          </header>

          {/* Progress Bar */}
          <div className="mt-3 px-0.5">
            <div className="h-2.5 w-full rounded-full bg-[#EFE3C2] overflow-hidden p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#16A99B] to-[#32C39A] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Flashcard */}
          <section className="mt-4 rounded-3xl bg-gradient-to-b from-white to-[#FCF8EC] border-2 border-[#E7D8B1] p-3.5 text-center shadow-[0_7px_0_#E2D2AA,0_14px_24px_rgba(15,23,42,0.1)]">
            <div className="rounded-2xl bg-gradient-to-b from-[#E8F8F5] to-[#CBEFE7] border-2 border-[#16A99B]/35 min-h-[235px] px-4 py-5 flex items-center justify-center shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]">
              <div
                dir="rtl"
                className="text-[88px] sm:text-[98px] leading-[1.65] font-bold text-slate-950 select-none"
                style={{ fontFamily: "'Noto Naskh Arabic', 'Amiri', serif" }}
              >
                {current.arabic}
              </div>
            </div>

            {/* Audio CTA */}
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={playAudio}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-black text-sm transition cursor-pointer ${
                  isPlaying
                    ? "bg-gradient-to-b from-[#FFE066] to-[#FFC324] text-slate-950 shadow-[0_4px_0_#C98A00]"
                    : "bg-gradient-to-b from-[#1CC4B2] to-[#0F9688] hover:brightness-105 text-white shadow-[0_5px_0_#0A6B61,0_10px_16px_rgba(15,23,42,0.18)] active:translate-y-0.5"
                }`}
              >
                <SpeakerIcon playing={isPlaying} />
                <span>{isPlaying ? "Sedang Main..." : "Dengar Bacaan"}</span>
              </button>
            </div>

            {/* Choices: 3D tactile pills */}
            <div className="grid grid-cols-3 gap-2.5 w-full mt-6">
              {current.choices.map((choice) => {
                const isSelected = selectedChoice === choice;
                const isCorrect = choice === current.transliteration;

                let btnStyle =
                  "bg-gradient-to-b from-white to-[#FFF9EB] border-2 border-[#DEC38E] text-slate-950 shadow-[0_5px_0_#D2B376] hover:from-[#FFFDF7] hover:to-[#FFF3D6]";
                let tagText = "PILIH";
                let tagStyle = "text-[#9A6B19]/75";

                if (isSelected && isCorrect) {
                  btnStyle =
                    "bg-gradient-to-b from-[#F2FCF9] to-[#D4F3EC] border-2 border-[#16A99B] text-[#0B7A6F] shadow-[0_5px_0_#0E8A7D]";
                  tagText = "BETUL";
                  tagStyle = "text-[#0E8A7D]";
                } else if (isSelected && !isCorrect) {
                  btnStyle =
                    "bg-gradient-to-b from-[#FFF6F6] to-[#FBDAD8] border-2 border-[#E8665E] text-[#B83B34] shadow-[0_5px_0_#C94B44]";
                  tagText = "CUBA LAGI";
                  tagStyle = "text-[#C94B44]";
                }

                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => handleChoice(choice)}
                    className={`w-full py-3.5 px-2 rounded-2xl flex flex-col items-center justify-center gap-1 transition active:translate-y-1 active:shadow-none cursor-pointer ${btnStyle}`}
                  >
                    <span className={`text-[9px] font-black tracking-widest ${tagStyle}`}>
                      {tagText}
                    </span>
                    <span className="font-black text-2xl leading-none">
                      {choice}
                    </span>
                  </button>
                );
              })}
            </div>

            {feedback && (
              <p className="mt-4 text-sm font-bold text-slate-900 bg-[#FFF8E4] border-2 border-[#E7D8B1] rounded-2xl px-4 py-2.5">
                {feedback}
              </p>
            )}
          </section>
        </div>

        {/* Footer Controls */}
        <footer className="mt-5 pt-3 border-t border-[#EFE3C2] flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => {
              stopAudio();
              setFeedback("");
              setSelectedChoice(null);
              setIndex((i) => Math.max(0, i - 1));
            }}
            className="px-4 py-2.5 rounded-full bg-white border-2 border-[#E5CFA3] text-xs font-extrabold text-slate-800 shadow-[0_3px_0_#E5CFA3] disabled:opacity-40 hover:bg-[#FFF9E8] active:translate-y-0.5 transition cursor-pointer"
          >
            ← Sebelum
          </button>

          <span className="text-xs font-black text-slate-900">
            Kad {index + 1} / {lessons.length}
          </span>

          <button
            type="button"
            disabled={index === lessons.length - 1}
            onClick={() => {
              stopAudio();
              setFeedback("");
              setSelectedChoice(null);
              setIndex((i) => Math.min(lessons.length - 1, i + 1));
            }}
            className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#FFE066] to-[#FFC324] text-slate-950 text-xs font-black shadow-[0_4px_0_#C98A00] disabled:opacity-40 hover:brightness-105 active:translate-y-0.5 transition cursor-pointer"
          >
            Seterusnya →
          </button>
        </footer>
      </div>
    </main>
  );
}