import React, { useState } from 'react';

const jilidList = [
  {
    id: 1,
    title: "Iqra' 1",
    subtitle: 'MULA • 28 Kad',
    arabic: 'ا ب ت',
    cardBg: 'from-[#E8F8F5] to-[#D1F2EB]',
    tileBg: 'from-[#16A99B] via-[#139B8E] to-[#0C7D73]',
    border: 'border-[#16A99B]/55',
    badgeBg: 'bg-white text-[#0E8A7D] border border-[#16A99B]/30',
    unlocked: true,
    badge: 'Open',
  },
  {
    id: 2,
    title: "Iqra' 2",
    subtitle: 'Sambung • Pro',
    arabic: 'بتث',
    cardBg: 'from-[#FDECEC] to-[#FAD6D4]',
    tileBg: 'from-[#F37B74] via-[#E96760] to-[#D24F48]',
    border: 'border-[#F37B74]/55',
    badgeBg: 'bg-white text-[#C94B44] border border-[#F37B74]/30',
    unlocked: false,
    badge: 'Kunci 🔒',
  },
  {
    id: 3,
    title: "Iqra' 3",
    subtitle: 'Baris Bawah/Depan',
    arabic: 'ـِ  ـُ',
    cardBg: 'from-[#FFF8E4] to-[#FDECC0]',
    tileBg: 'from-[#F9BE2E] via-[#F0AA18] to-[#D48E09]',
    border: 'border-[#F7B727]/60',
    badgeBg: 'bg-white text-[#B37604] border border-[#F7B727]/35',
    unlocked: false,
    badge: 'Kunci 🔒',
  },
  {
    id: 4,
    title: "Iqra' 4",
    subtitle: 'Tanwin & Sukun',
    arabic: 'ً  ٍ  ٌ',
    cardBg: 'from-[#EEF0FC] to-[#DCE1F9]',
    tileBg: 'from-[#6B79CE] via-[#5967BE] to-[#424FA3]',
    border: 'border-[#6875C9]/55',
    badgeBg: 'bg-white text-[#4653A6] border border-[#6875C9]/30',
    unlocked: false,
    badge: 'Pro 🔒',
  },
  {
    id: 5,
    title: "Iqra' 5",
    subtitle: 'Tasydid & Mad',
    arabic: 'ـّ  ~',
    cardBg: 'from-[#EAF8EE] to-[#D4F0DC]',
    tileBg: 'from-[#56B86C] via-[#46A55B] to-[#328545]',
    border: 'border-[#56B86C]/55',
    badgeBg: 'bg-white text-[#2F7E41] border border-[#56B86C]/30',
    unlocked: false,
    badge: 'Kunci 🔒',
  },
  {
    id: 6,
    title: "Iqra' 6",
    subtitle: 'Nun & Mim Mati',
    arabic: 'ن  م',
    cardBg: 'from-[#F5ECFA] to-[#EAD7F5]',
    tileBg: 'from-[#9E5DB9] via-[#8B4AA6] to-[#6E3487]',
    border: 'border-[#9A59B5]/55',
    badgeBg: 'bg-white text-[#72368B] border border-[#9A59B5]/30',
    unlocked: false,
    badge: 'Kunci 🔒',
  },
];

const text3D = {
  textShadow: '0 2px 0 rgba(15, 23, 42, 0.3), 0 4px 10px rgba(15, 23, 42, 0.18)',
};

const arabic3D = {
  fontFamily: "'Noto Naskh Arabic', 'Amiri', serif",
  textShadow: '0 2px 0 rgba(15, 23, 42, 0.36), 0 5px 10px rgba(0, 0, 0, 0.22)',
};

function StarSvg({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      style={{ filter: 'drop-shadow(0 2px 0 rgba(146, 64, 14, 0.45))' }}
      aria-hidden="true"
    >
      <path d="M12 2.4l2.95 6.08 6.7.97-4.85 4.72 1.15 6.67L12 17.36l-5.95 3.15 1.15-6.67-4.85-4.72 6.7-.97L12 2.4Z" />
    </svg>
  );
}

function AvatarDuoKopiahTudung() {
  return (
    <svg viewBox="0 0 52 52" className="w-12 h-12 shrink-0" aria-hidden="true">
      <rect x="2" y="2" width="48" height="48" rx="15" fill="#FDF3DC" stroke="#E5CFA3" strokeWidth="2" />
      <g>
        <path d="M10 45c.5-7 4-10.5 8-10.5s7.5 3.5 8 10.5" fill="#2A9D8F" stroke="#1B5E56" strokeWidth="1.6" />
        <circle cx="18" cy="24" r="6.8" fill="#F6C7A3" stroke="#4A2E1B" strokeWidth="1.6" />
        <rect x="12.5" y="13.5" width="11" height="5.5" rx="2" fill="#264653" stroke="#162931" strokeWidth="1.4" />
        <circle cx="15.8" cy="24" r="1" fill="#1E293B" />
        <circle cx="20.2" cy="24" r="1" fill="#1E293B" />
        <path d="M16.2 27.2q1.8 1.5 3.6 0" fill="none" stroke="#4A2E1B" strokeWidth="1.3" strokeLinecap="round" />
      </g>
      <g>
        <path d="M26 45c.5-6.5 3.8-9.5 7.5-9.5s7 3 7.5 9.5" fill="#9D7BB8" stroke="#62467A" strokeWidth="1.6" />
        <path d="M25.5 24.5c0-8.2 16-8.2 16 0v11.5h-16V24.5Z" fill="#E88D9A" stroke="#9B4D59" strokeWidth="1.6" />
        <circle cx="33.5" cy="24.5" r="6" fill="#F6C7A3" stroke="#4A2E1B" strokeWidth="1.5" />
        <circle cx="31.5" cy="24.5" r="1" fill="#1E293B" />
        <circle cx="35.5" cy="24.5" r="1" fill="#1E293B" />
        <path d="M31.9 27.6q1.6 1.4 3.2 0" fill="none" stroke="#4A2E1B" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function GearIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

function QuickIcon({ type }) {
  if (type === 'audio') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#129B8E] shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M11 5L6 9H3v6h3l5 4V5Zm5.2 2.4a1 1 0 0 1 1.4 0 6.5 6.5 0 0 1 0 9.2 1 1 0 1 1-1.4-1.4 4.5 4.5 0 0 0 0-6.4 1 1 0 0 1 0-1.4Z" />
      </svg>
    );
  }
  if (type === 'trophy') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#E6A317] shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M6 4h12v3h3a1 1 0 0 1 1 1v1a5 5 0 0 1-4.2 4.9A6 6 0 0 1 13 17.9V20h3v2H8v-2h3v-2.1A6 6 0 0 1 6.2 13.9 5 5 0 0 1 2 9V8a1 1 0 0 1 1-1h3V4Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#F2B705] shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a8.5 8.5 0 1 0 11.2 11.2Z" />
    </svg>
  );
}

function NavIcon({ id, active }) {
  const cls = `w-5 h-5 ${active ? 'text-[#0E8A7D]' : 'text-slate-700'}`;
  if (id === 'home') {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
      </svg>
    );
  }
  if (id === 'belajar') {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22V5.5Zm16 0A2.5 2.5 0 0 0 17.5 3H13v17h4.5A2.5 2.5 0 0 1 20 22V5.5Z" />
      </svg>
    );
  }
  if (id === 'latihan') {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3.5" fill={active ? 'currentColor' : 'none'} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={cls} fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6" />
    </svg>
  );
}

function KampungBannerFallback() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E7D8B1] bg-gradient-to-b from-[#FBF1D5] via-[#FFF8E3] to-[#E9F1D5] px-4 py-5 text-center">
      <h2 className="text-2xl font-black tracking-tight text-[#1E8A7D]" style={text3D}>
        IQRA&apos; <span className="text-[#F09D19]">KAMPUNG</span>
      </h2>
      <p className="mt-1 text-xs font-bold text-slate-900">
        Belajar Mengaji Santai &amp; Seronok
      </p>
    </div>
  );
}

export default function Home({
  userName = 'Lio',
  stars = 12,
  currentCard = 4,
  totalCards = 28,
  onStartLesson,
  onLockedClick,
}) {
  const [bannerMissing, setBannerMissing] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const progressPct = Math.min(
    Math.max((currentCard / Math.max(totalCards, 1)) * 100, 8),
    100
  );

  return (
    <div
      className="min-h-screen bg-[#F6EDD3] sm:py-6 flex justify-center text-slate-900"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <div className="relative w-full max-w-[430px] min-h-screen sm:min-h-[840px] bg-[#FFFDF4] sm:rounded-[36px] sm:border-[6px] sm:border-slate-900 sm:shadow-2xl overflow-hidden pb-24">
        {/* Header */}
        <header className="px-4 pt-4 pb-2.5 flex items-center justify-between gap-2 bg-[#FBF4DF]/90 border-b border-[#EFE3C2]">
          <div className="flex items-center gap-2.5 min-w-0">
            <AvatarDuoKopiahTudung />
            <div className="truncate">
              <p className="text-[11px] font-semibold text-slate-800 leading-none">
                Assalamualaikum,
              </p>
              <h1 className="text-base font-black text-slate-950 leading-tight mt-0.5 truncate">
                {userName}!
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-label="Tetapan"
              className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-[0_2px_0_#CBD5E1] hover:bg-slate-50 cursor-pointer"
            >
              <GearIcon />
            </button>
            <div className="flex items-center gap-1.5 bg-white border border-amber-300 px-3 py-1.5 rounded-full shadow-[0_3px_0_#F59E0B,0_4px_10px_rgba(15,23,42,0.12)]">
              <StarSvg className="w-4 h-4 text-[#FFC324]" />
              <span className="text-xs font-black text-slate-950 tracking-tight">
                {stars} Bintang
              </span>
            </div>
          </div>
        </header>

        {/* Banner kampung */}
        <section className="px-4 pt-3">
          {bannerMissing ? (
            <KampungBannerFallback />
          ) : (
            <div className="relative overflow-hidden rounded-3xl border border-[#E7D8B1] bg-[#FBF1D5] shadow-sm">
              <img
                src="/images/kampung-banner.png"
                alt="Iqra' Kampung"
                onError={() => setBannerMissing(true)}
                className="w-full h-36 object-cover object-center block"
              />
            </div>
          )}
        </section>

        {/* Kad Sambung Belajar */}
        <section className="px-4 mt-4">
          <p className="text-xs font-extrabold text-slate-900 mb-1.5">
            Featured Mention • Sambung Bacaan
          </p>
          <div className="rounded-2xl bg-gradient-to-r from-[#16A99B] via-[#1DB39E] to-[#32C39A] p-3.5 text-white shadow-[0_6px_0_#0D7A6F,0_12px_20px_rgba(15,23,42,0.18)] border border-white/25 flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-black leading-tight" style={text3D}>
                Sambung Belajar
              </h3>
              <p
                className="text-xs font-semibold text-white/95 mt-0.5 truncate"
                style={{ textShadow: '0 1px 2px rgba(0,0,0,0.28)' }}
              >
                Iqra&apos; 1 • Kad {currentCard}: Huruf Berbaris Atas
              </p>

              <div className="mt-2.5 flex items-center gap-2">
                <div className="flex-1 bg-black/20 h-2.5 rounded-full overflow-hidden p-0.5">
                  <div
                    className="bg-[#FFD24C] h-full rounded-full transition-all"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <div className="flex items-center gap-0.5 shrink-0 text-[#FFD24C]">
                  <StarSvg className="w-3.5 h-3.5" />
                  <StarSvg className="w-3.5 h-3.5" />
                  <StarSvg className="w-3.5 h-3.5" />
                </div>
              </div>
              <p className="text-[11px] text-white mt-1 font-bold">
                {currentCard} / {totalCards} Kad selesai
              </p>
            </div>

            <button
              type="button"
              onClick={() => onStartLesson?.(1)}
              className="shrink-0 bg-gradient-to-b from-[#FFE066] to-[#FFC324] hover:brightness-105 active:translate-y-0.5 transition text-slate-950 font-black text-xs px-4 py-2.5 rounded-full shadow-[0_4px_0_#C98A00,0_6px_12px_rgba(0,0,0,0.2)] cursor-pointer"
            >
              Mula Mengaji ▶
            </button>
          </div>
        </section>

        {/* Grid Pilih Iqra' (Jilid 1 - 6) */}
        <section className="px-4 mt-5">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-extrabold text-slate-950">
              Pilih Iqra&apos; (Jilid 1 - 6)
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {jilidList.map((jilid) => (
              <button
                key={jilid.id}
                type="button"
                onClick={() =>
                  jilid.unlocked
                    ? onStartLesson?.(jilid.id)
                    : onLockedClick?.(jilid)
                }
                className={`rounded-2xl border-2 bg-gradient-to-b ${jilid.cardBg} p-2 text-center transition active:translate-y-0.5 shadow-[0_4px_0_rgba(15,23,42,0.12)] hover:shadow-md cursor-pointer ${jilid.border}`}
              >
                <div
                  className={`h-20 px-1 rounded-xl bg-gradient-to-b ${jilid.tileBg} flex items-center justify-center text-white text-[28px] leading-none font-bold whitespace-nowrap overflow-hidden shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_3px_0_rgba(0,0,0,0.18)]`}
                  dir="rtl"
                  style={arabic3D}
                >
                  {jilid.arabic}
                </div>
                <p className="mt-1.5 text-xs font-black text-slate-950 leading-tight">
                  {jilid.title}
                </p>
                <p className="text-[10px] font-semibold text-slate-700 leading-tight mt-0.5 line-clamp-1">
                  {jilid.subtitle}
                </p>
                <div className="mt-1.5">
                  <span
                    className={`inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${jilid.badgeBg}`}
                  >
                    {jilid.badge}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Quick Access */}
        <section className="px-4 mt-5">
          <p className="text-xs font-extrabold text-slate-900 mb-2">
            Quick Access / Minis
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onStartLesson?.(1)}
              className="flex items-center justify-center gap-1.5 bg-white border border-[#E7DEC4] rounded-2xl py-2.5 px-2 shadow-[0_2px_0_#E7DEC4] hover:bg-amber-50/60 cursor-pointer"
            >
              <QuickIcon type="audio" />
              <span className="text-[10.5px] font-extrabold text-slate-900 leading-tight text-left">
                Latihan Sebutan
              </span>
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-1.5 bg-white border border-[#E7DEC4] rounded-2xl py-2.5 px-2 shadow-[0_2px_0_#E7DEC4] hover:bg-amber-50/60 cursor-pointer"
            >
              <QuickIcon type="trophy" />
              <span className="text-[10.5px] font-extrabold text-slate-900 leading-tight text-left">
                Papan Markah
              </span>
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-1.5 bg-white border border-[#E7DEC4] rounded-2xl py-2.5 px-2 shadow-[0_2px_0_#E7DEC4] hover:bg-amber-50/60 cursor-pointer"
            >
              <QuickIcon type="moon" />
              <span className="text-[10.5px] font-extrabold text-slate-900 leading-tight text-left">
                Zikir Harian
              </span>
            </button>
          </div>
        </section>

        {/* Bottom Nav */}
        <nav className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-[#ECE3C9] px-4 py-2">
          <div className="grid grid-cols-4 gap-1 text-[10.5px] font-bold">
            {[
              { id: 'home', label: 'Home', action: () => {} },
              { id: 'belajar', label: 'Belajar', action: () => onStartLesson?.(1) },
              { id: 'latihan', label: 'Latihan', action: () => {} },
              { id: 'profil', label: 'Profil', action: () => {} },
            ].map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    item.action();
                  }}
                  className={`flex flex-col items-center py-1.5 rounded-xl transition cursor-pointer ${
                    active
                      ? 'bg-[#E3F7F4] text-[#0E8A7D] font-extrabold'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <NavIcon id={item.id} active={active} />
                  <span className="mt-1">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}