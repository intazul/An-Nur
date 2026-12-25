import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  MapPin,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  CompanionGroup,
  MUHAMMAD_SHAMAIL_AND_NAMES,
  SACRED_ATLAS_LOCATIONS,
  SAHABAH_AND_AHL_AL_BAYT,
} from '../data/seerahAndAtlasData';
import { ASMA_AL_HUSNA } from '../data/sacredCompanionsData';
import { HighlightedText } from './HighlightedText';

export type SeerahAtlasTab = 'sahabah' | 'atlas' | 'names_shamail';

interface SeerahAtlasSuiteViewProps {
  initialTab?: SeerahAtlasTab;
  onBack: () => void;
  onOpenAyahInReader: (surahNumber: number, ayahNumber: number) => void;
}

export const SeerahAtlasSuiteView: React.FC<SeerahAtlasSuiteViewProps> = ({
  initialTab = 'sahabah',
  onBack,
  onOpenAyahInReader,
}) => {
  const [activeTab, setActiveTab] = useState<SeerahAtlasTab>(initialTab);
  const [companionGroup, setCompanionGroup] = useState<CompanionGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAtlasId, setSelectedAtlasId] = useState<string>('makkah_kabah');
  const [showHijrahTrail, setShowHijrahTrail] = useState(true);
  const [namesSubTab, setNamesSubTab] = useState<'muhammad' | 'allah'>('muhammad');

  const q = searchQuery.trim().toLowerCase();

  const filteredCompanions = useMemo(() => {
    return SAHABAH_AND_AHL_AL_BAYT.filter((c) => {
      if (companionGroup !== 'all' && c.group !== companionGroup) return false;
      if (!q) return true;
      return (
        c.nameEnglish.toLowerCase().includes(q) ||
        c.titleEnglish.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.definingMoment.toLowerCase().includes(q)
      );
    });
  }, [companionGroup, q]);

  const selectedLocation = useMemo(
    () =>
      SACRED_ATLAS_LOCATIONS.find((l) => l.id === selectedAtlasId) ||
      SACRED_ATLAS_LOCATIONS[0],
    [selectedAtlasId]
  );

  const hijrahPathPoints = useMemo(() => {
    return SACRED_ATLAS_LOCATIONS.filter((l) => l.hijrahOrder !== undefined)
      .sort((a, b) => (a.hijrahOrder || 0) - (b.hijrahOrder || 0))
      .map((l) => `${l.svgX},${l.svgY}`)
      .join(' ');
  }, []);

  const filteredShamail = useMemo(() => {
    if (!q) return MUHAMMAD_SHAMAIL_AND_NAMES;
    return MUHAMMAD_SHAMAIL_AND_NAMES.filter(
      (item) =>
        item.titleEnglish.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredAsma = useMemo(() => {
    if (!q) return ASMA_AL_HUSNA;
    return ASMA_AL_HUSNA.filter(
      (n) =>
        n.transliteration.toLowerCase().includes(q) ||
        n.meaning.toLowerCase().includes(q) ||
        n.quranRef.toLowerCase().includes(q) ||
        n.arabic.includes(q)
    );
  }, [q]);

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-black text-black dark:text-white overflow-hidden select-none animate-view-enter">
      {/* Header */}
      <header className="px-4 pt-3 pb-3 border-b border-black/15 dark:border-white/15 bg-white dark:bg-black shrink-0 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={onBack}
              className="min-h-[40px] min-w-[40px] rounded-full border-[1.5px] border-black dark:border-white bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center active:scale-95 transition-colors shrink-0"
              aria-label="Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A7214] dark:text-[#E5C158] block truncate">
                Seerah, Sahabah &amp; Sacred Geography
              </span>
              <h1 className="text-base font-bold font-cinzel leading-tight truncate">
                Companions · Atlas · Shama’il
              </h1>
            </div>
          </div>
        </div>

        {/* 3 Studio Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
          {[
            { id: 'sahabah', label: 'Sahabah & Family' },
            { id: 'atlas', label: 'Hijrah Atlas' },
            { id: 'names_shamail', label: 'Names & Shama’il' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as SeerahAtlasTab)}
              className={`min-h-[38px] px-2 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-black text-white dark:bg-white dark:text-black shadow-2xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab !== 'atlas' && (
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === 'sahabah'
                  ? 'Search Khadijah, Abu Bakr, Salman, Bilal...'
                  : 'Search Prophetic Names, Shama’il, or 99 Names...'
              }
              className="w-full min-h-[38px] pl-9 pr-8 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-xs focus:outline-none focus:border-black dark:focus:border-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-500"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </header>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth-touch">
        {/* TAB 1: Sahabah, Mothers & Ahl al-Bayt */}
        {activeTab === 'sahabah' && (
          <div className="space-y-3.5 pb-6">
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              {[
                { id: 'all', label: 'All Chronicles' },
                { id: 'mothers_ahl_bayt', label: 'Mothers & Ahl al-Bayt' },
                { id: 'khulafa', label: '4 Caliphs' },
                { id: 'sahabah', label: 'Noble Companions' },
              ].map((g) => (
                <button
                  key={g.id}
                  onClick={() => setCompanionGroup(g.id as CompanionGroup)}
                  className={`min-h-[36px] px-3 py-1 rounded-xl border text-xs font-bold ${
                    companionGroup === g.id
                      ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                      : 'bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            {filteredCompanions.map((comp) => (
              <article
                key={comp.id}
                className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-2.5 card-elevated"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>{comp.eraNote}</span>
                    </span>
                    <h2 className="text-sm font-bold leading-snug mt-0.5">{comp.nameEnglish}</h2>
                    <p className="text-[11px] font-semibold text-neutral-500">
                      {comp.titleEnglish}
                    </p>
                  </div>
                  <span
                    dir="rtl"
                    className="font-quran text-lg text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] shrink-0 text-right"
                  >
                    {comp.nameArabic}
                  </span>
                </div>

                <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  <HighlightedText text={comp.summary} />
                </p>

                <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                    Defining Moment
                  </span>
                  <p className="text-xs leading-relaxed">
                    <HighlightedText text={comp.definingMoment} />
                  </p>
                </div>

                <p className="text-xs italic text-[#8A6412] dark:text-[#E5C158] leading-relaxed">
                  <HighlightedText text={comp.virtueHadith} />
                </p>

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-neutral-200/70 dark:border-neutral-800/70 text-[10.5px]">
                  <span className="text-neutral-500 truncate">{comp.source}</span>
                  {comp.quranRef && (
                    <button
                      onClick={() =>
                        onOpenAyahInReader(comp.quranRef!.surahNumber, comp.quranRef!.ayahNumber)
                      }
                      className="px-2.5 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>{comp.quranRef.label}</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 2: Interactive Hijrah & Sacred Geography Atlas */}
        {activeTab === 'atlas' && (
          <div className="space-y-4 pb-6">
            <div className="p-3 rounded-2xl bg-[#0C0A05] text-white border border-[#D4AF37]/50 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C158] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Sacred Hijaz &amp; Jerusalem Vector Atlas</span>
                </span>
                <button
                  onClick={() => setShowHijrahTrail((p) => !p)}
                  className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${
                    showHijrahTrail
                      ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                      : 'bg-black text-white border-white/25'
                  }`}
                >
                  {showHijrahTrail ? 'Hijrah Trail: On' : 'Hijrah Trail: Off'}
                </button>
              </div>

              {/* Offline Vector Map SVG */}
              <div className="w-full rounded-2xl bg-[#131008] border border-[#D4AF37]/25 overflow-hidden">
                <svg viewBox="0 0 320 410" className="w-full h-72 select-none">
                  {/* Subtle lat/lng grid */}
                  <g stroke="#D4AF37" strokeOpacity="0.1" strokeWidth="1">
                    <line x1="0" y1="80" x2="320" y2="80" />
                    <line x1="0" y1="160" x2="320" y2="160" />
                    <line x1="0" y1="240" x2="320" y2="240" />
                    <line x1="0" y1="320" x2="320" y2="320" />
                    <line x1="80" y1="0" x2="80" y2="410" />
                    <line x1="160" y1="0" x2="160" y2="410" />
                    <line x1="240" y1="0" x2="240" y2="410" />
                  </g>

                  {/* Red Sea coastline silhouette */}
                  <path
                    d="M0 0 L76 0 L86 90 L64 165 L78 245 L88 320 L108 410 L0 410 Z"
                    fill="#18222B"
                    fillOpacity="0.7"
                  />
                  <text x="16" y="210" fill="#7FA6C4" fontSize="9" fontWeight="bold" opacity="0.7">
                    RED SEA
                  </text>

                  {/* Isra route line (Makkah -> Al-Aqsa) */}
                  <line
                    x1="165"
                    y1="345"
                    x2="135"
                    y2="42"
                    stroke="#FFFFFF"
                    strokeOpacity="0.25"
                    strokeDasharray="3 5"
                    strokeWidth="1.5"
                  />

                  {/* Hijrah golden route */}
                  {showHijrahTrail && (
                    <polyline
                      points={hijrahPathPoints}
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="2.4"
                      strokeDasharray="5 4"
                    />
                  )}

                  {/* Clickable Location Pins */}
                  {SACRED_ATLAS_LOCATIONS.map((loc) => {
                    const isSelected = loc.id === selectedLocation.id;
                    return (
                      <g
                        key={loc.id}
                        onClick={() => setSelectedAtlasId(loc.id)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={loc.svgX}
                          cy={loc.svgY}
                          r={isSelected ? 12 : 8}
                          fill={isSelected ? '#D4AF37' : '#D4AF37'}
                          fillOpacity={isSelected ? 0.25 : 0.08}
                        />
                        <circle
                          cx={loc.svgX}
                          cy={loc.svgY}
                          r={isSelected ? 6 : 4.2}
                          fill={isSelected ? '#D4AF37' : '#FFFFFF'}
                          stroke="#000000"
                          strokeWidth="1.5"
                        />
                        <text
                          x={loc.svgX + 9}
                          y={loc.svgY + 3}
                          fill={isSelected ? '#F3D578' : '#E5E5E5'}
                          fontSize={isSelected ? '9.5' : '8'}
                          fontWeight={isSelected ? 'bold' : 'normal'}
                        >
                          {loc.nameEnglish.split(' (')[0].split(' · ')[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Quick Location Selector Strip */}
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              {SACRED_ATLAS_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setSelectedAtlasId(loc.id)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-xl border text-[11px] font-bold ${
                    selectedLocation.id === loc.id
                      ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                      : 'bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800'
                  }`}
                >
                  {loc.nameEnglish.split(' (')[0].split(' · ')[0]}
                </button>
              ))}
            </div>

            {/* Selected Location Dossier */}
            <article className="p-4 rounded-2xl border-[1.5px] border-[#D4AF37]/60 bg-[#FFFDF7] dark:bg-[#120E04] space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>
                      {selectedLocation.regionLabel} · {selectedLocation.distanceFromMakkah}
                    </span>
                  </span>
                  <h2 className="text-base font-bold font-cinzel mt-0.5">
                    {selectedLocation.nameEnglish}
                  </h2>
                </div>
                <span
                  dir="rtl"
                  className="font-quran text-lg text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] shrink-0"
                >
                  {selectedLocation.nameArabic}
                </span>
              </div>

              <p className="text-[11.5px] font-semibold text-neutral-600 dark:text-neutral-400">
                Terrain: {selectedLocation.terrainNote}
              </p>

              <p className="text-xs text-black dark:text-white leading-relaxed">
                <HighlightedText text={selectedLocation.historicalEvent} />
              </p>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#D4AF37]/25 text-[10.5px]">
                <span className="text-neutral-500">{selectedLocation.source}</span>
                {selectedLocation.quranRef && (
                  <button
                    onClick={() =>
                      onOpenAyahInReader(
                        selectedLocation.quranRef!.surahNumber,
                        selectedLocation.quranRef!.ayahNumber
                      )
                    }
                    className="px-2.5 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black font-bold flex items-center gap-1"
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>Read {selectedLocation.quranRef.label}</span>
                  </button>
                )}
              </div>
            </article>
          </div>
        )}

        {/* TAB 3: Muhammad's Names & Shama'il + 99 Names of Allah */}
        {activeTab === 'names_shamail' && (
          <div className="space-y-3.5 pb-6">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <button
                onClick={() => setNamesSubTab('muhammad')}
                className={`min-h-[36px] rounded-xl text-xs font-bold ${
                  namesSubTab === 'muhammad'
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Messenger’s Names &amp; Shama’il
              </button>
              <button
                onClick={() => setNamesSubTab('allah')}
                className={`min-h-[36px] rounded-xl text-xs font-bold ${
                  namesSubTab === 'allah'
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                99 Names of Allah
              </button>
            </div>

            {namesSubTab === 'muhammad' ? (
              <div className="space-y-3">
                {filteredShamail.map((item) => (
                  <article
                    key={item.id}
                    className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-2 card-elevated"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>{item.type === 'name' ? 'Noble Name' : 'Shama’il Portrait'}</span>
                        </span>
                        <h3 className="text-sm font-bold mt-0.5">{item.titleEnglish}</h3>
                        <p className="text-[11px] text-neutral-500">{item.subtitle}</p>
                      </div>
                      <span
                        dir="rtl"
                        className="font-quran text-lg text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] shrink-0 text-right max-w-[44%]"
                      >
                        {item.arabicText}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      <HighlightedText text={item.detail} />
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-1 text-[10.5px]">
                      <span className="text-neutral-500">{item.source}</span>
                      {item.quranRef && (
                        <button
                          onClick={() =>
                            onOpenAyahInReader(item.quranRef!.surahNumber, item.quranRef!.ayahNumber)
                          }
                          className="px-2.5 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black font-bold flex items-center gap-1"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>{item.quranRef.label}</span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {filteredAsma.map((name) => (
                  <div
                    key={name.number}
                    className="p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-mono font-bold text-neutral-500">
                        #{name.number}
                      </span>
                      <span
                        dir="rtl"
                        className="font-quran text-xl text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0]"
                      >
                        {name.arabic}
                      </span>
                    </div>
                    <h3 className="text-xs font-bold">{name.transliteration}</h3>
                    <p className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400">
                      <HighlightedText text={name.meaning} />
                    </p>
                    <p className="text-[10.5px] font-mono text-neutral-500 leading-snug">
                      Ref: {name.quranRef}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
