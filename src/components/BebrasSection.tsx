import React, { useMemo, useState } from 'react';
import { BebrasCertificate } from '../types';
import bebrasData from '../data/bebras2026.json';
import {
  Award,
  Search,
  ExternalLink,
  X,
  Star,
  Info,
  Sparkles,
  FileBadge2
} from 'lucide-react';
import { ChristmasTreeCornerSvg } from './ChristmasDecorations';

const ROOM_FILTERS = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'ป.6/1', label: 'ป.6/1' },
  { id: 'ป.6/2', label: 'ป.6/2' },
  { id: 'ป.6/3', label: 'ป.6/3' },
  { id: 'ป.6/4', label: 'ป.6/4' },
  { id: 'ป.6/5', label: 'ป.6/5' },
  { id: 'ป.6/6', label: 'ป.6/6' },
  { id: 'ป.6/7', label: 'ป.6/7' }
];

const BuntingFlagsSvg: React.FC = () => (
  <svg
    viewBox="0 0 1200 64"
    fill="none"
    preserveAspectRatio="none"
    className="w-full h-10 sm:h-12 pointer-events-none select-none"
    aria-hidden="true"
  >
    <path d="M0,4 Q300,32 600,10 Q900,32 1200,4" stroke="#1e293b" strokeWidth="3" fill="none" />
    {[
      { x: 35, y: 9, color: '#DC2626', rot: 6 },
      { x: 95, y: 15, color: '#16A34A', rot: 4 },
      { x: 155, y: 19, color: '#FBBF24', rot: 2 },
      { x: 215, y: 21, color: '#DC2626', rot: 0 },
      { x: 275, y: 22, color: '#16A34A', rot: -2 },
      { x: 335, y: 20, color: '#FBBF24', rot: -4 },
      { x: 395, y: 17, color: '#DC2626', rot: -4 },
      { x: 455, y: 14, color: '#16A34A', rot: -2 },
      { x: 515, y: 12, color: '#FBBF24', rot: 0 },
      { x: 645, y: 12, color: '#DC2626', rot: 2 },
      { x: 705, y: 16, color: '#16A34A', rot: 4 },
      { x: 765, y: 20, color: '#FBBF24', rot: 2 },
      { x: 825, y: 22, color: '#DC2626', rot: 0 },
      { x: 885, y: 21, color: '#16A34A', rot: -2 },
      { x: 945, y: 19, color: '#FBBF24', rot: -3 },
      { x: 1005, y: 15, color: '#DC2626', rot: -4 },
      { x: 1065, y: 11, color: '#16A34A', rot: -5 },
      { x: 1125, y: 7, color: '#FBBF24', rot: -6 }
    ].map((flag, idx) => (
      <polygon
        key={idx}
        points={`${flag.x},${flag.y} ${flag.x + 38},${flag.y + 2} ${flag.x + 17},${flag.y + 34}`}
        fill={flag.color}
        stroke="#1e293b"
        strokeWidth="2.5"
        strokeLinejoin="round"
        transform={`rotate(${flag.rot}, ${flag.x + 18}, ${flag.y})`}
      />
    ))}
  </svg>
);

const getRoomSortRank = (room: string): number => {
  const trimmed = (room || '').trim();
  if (!trimmed || trimmed === 'รอตรวจสอบ') {
    return Number.MAX_SAFE_INTEGER;
  }
  const match = trimmed.match(/\/(\d+)/);
  if (match) {
    return parseInt(match[1], 10);
  }
  const fallback = trimmed.match(/\d+/);
  if (fallback) {
    return 1000 + parseInt(fallback[0], 10);
  }
  return 9999;
};

const getNoSortValue = (no: string): number => {
  const trimmed = String(no ?? '').trim();
  if (!trimmed) return Number.MAX_SAFE_INTEGER;
  const parsed = parseInt(trimmed, 10);
  return Number.isNaN(parsed) ? Number.MAX_SAFE_INTEGER : parsed;
};

const normalizeText = (value: string): string => {
  return value.replace(/\s+/g, '').toLowerCase();
};

const sortCertificates = (items: BebrasCertificate[]): BebrasCertificate[] => {
  return [...items].sort((a, b) => {
    const roomDiff = getRoomSortRank(a.room) - getRoomSortRank(b.room);
    if (roomDiff !== 0) return roomDiff;

    const noDiff = getNoSortValue(a.no) - getNoSortValue(b.no);
    if (noDiff !== 0) return noDiff;

    return a.name.localeCompare(b.name, 'th');
  });
};

const getDisplayRoom = (room: string): string => {
  const trimmed = (room || '').trim();
  if (!trimmed || trimmed === 'รอตรวจสอบ') {
    return 'ไม่ระบุห้อง';
  }
  return trimmed;
};

export const BebrasSection: React.FC = () => {
  const [activeRoom, setActiveRoom] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allCertificates = useMemo(
    () => sortCertificates(bebrasData as BebrasCertificate[]),
    []
  );

  const normalizedQuery = normalizeText(searchQuery);
  const isDigitsQuery = /^\d+$/.test(normalizedQuery);
  const shouldShowResults = activeRoom !== 'all' || normalizedQuery.length >= 2;

  const filteredCertificates = useMemo(() => {
    if (!shouldShowResults) return [];

    return allCertificates.filter((item) => {
      if (activeRoom !== 'all' && item.room !== activeRoom) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const trimmedNo = String(item.no ?? '').trim();
      if (isDigitsQuery) {
        if (!trimmedNo) return false;
        const parsedNo = parseInt(trimmedNo, 10);
        const parsedQuery = parseInt(normalizedQuery, 10);
        return !Number.isNaN(parsedNo) && parsedNo === parsedQuery;
      }

      const normalizedName = normalizeText(item.name);
      return normalizedName.includes(normalizedQuery);
    });
  }, [allCertificates, activeRoom, normalizedQuery, isDigitsQuery, shouldShowResults]);

  const handleReset = () => {
    setActiveRoom('all');
    setSearchQuery('');
  };

  const uniqueClassroomCount = useMemo(() => {
    const rooms = new Set(
      allCertificates
        .map((c) => (c.room || '').trim())
        .filter((r) => r && r !== 'รอตรวจสอบ')
    );
    return rooms.size;
  }, [allCertificates]);

  return (
    <div className="space-y-6 pb-20">
      {/* ========================================================= */}
      {/* 1. GAMIFIED WINTER CHRISTMAS HERO BANNER                  */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-slate-800 bg-gradient-to-b from-sky-200 via-cyan-100 to-red-50 shadow-[0_6px_0_#1e293b]">
        {/* Top Bunting Flags */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <BuntingFlagsSvg />
        </div>

        {/* Soft Winter Clouds */}
        <div className="absolute top-12 left-8 w-24 h-8 bg-white/85 rounded-full blur-[1px] pointer-events-none" />
        <div className="absolute top-16 left-20 w-16 h-8 bg-white/90 rounded-full pointer-events-none" />
        <div className="absolute top-14 right-1/3 w-28 h-9 bg-white/80 rounded-full pointer-events-none" />

        {/* Decorative Sparkle Shapes */}
        <div className="absolute top-16 left-1/4 w-3 h-3 rounded-full bg-red-500 border border-slate-800 rotate-12 pointer-events-none hidden sm:block" />
        <div className="absolute top-28 left-12 w-3.5 h-3.5 bg-amber-300 border border-slate-800 rotate-45 pointer-events-none hidden sm:block" />
        <div className="absolute top-20 right-1/4 w-3 h-3 rounded-full bg-emerald-500 border border-slate-800 pointer-events-none hidden sm:block" />

        {/* Corner Christmas Trees */}
        <div className="hidden lg:block absolute bottom-0 left-2 z-10 pointer-events-none">
          <ChristmasTreeCornerSvg />
        </div>
        <div className="hidden lg:block absolute bottom-0 right-2 z-10 pointer-events-none">
          <ChristmasTreeCornerSvg flip />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-20 pt-14 pb-8 px-5 sm:px-10 lg:px-14 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1 text-center lg:text-left space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/90 border-2 border-slate-800 px-3.5 py-1 rounded-full text-xs font-black text-emerald-700 shadow-[0_2px_0_#1e293b]">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>หอเกียรติยศ · Bebras Thailand Challenge 2026</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 leading-tight drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]">
                ใบประกาศ Bebras 2026
              </h1>
              <p className="text-sm sm:text-base text-slate-800 font-bold max-w-2xl leading-relaxed mx-auto lg:mx-0">
                ค้นหาและเปิดดูใบประกาศนียบัตรการเข้าร่วมการแข่งขัน{' '}
                <span className="text-blue-900 underline decoration-amber-400 decoration-2 underline-offset-4">
                  Bebras Thailand Challenge 2026
                </span>{' '}
                สำหรับนักเรียนชั้นประถมศึกษาปีที่ 6
              </p>
            </div>

            {/* Summary Info Strip (no scores) */}
            <div className="bg-white/90 backdrop-blur-sm border-2 border-slate-800 rounded-2xl shadow-[0_4px_0_#1e293b] p-3 sm:p-3.5 grid grid-cols-3 gap-2 sm:gap-0 sm:divide-x-2 sm:divide-slate-200 max-w-lg mx-auto lg:mx-0">
              <div className="px-2 text-center">
                <div className="text-[11px] font-bold text-slate-500">ใบประกาศในระบบ</div>
                <div className="text-base sm:text-lg font-black text-orange-600 tabular-nums">
                  {allCertificates.length} ใบ
                </div>
              </div>
              <div className="px-2 text-center">
                <div className="text-[11px] font-bold text-slate-500">ระดับชั้น</div>
                <div className="text-base sm:text-lg font-black text-emerald-700">
                  ป.6
                </div>
              </div>
              <div className="px-2 text-center">
                <div className="text-[11px] font-bold text-slate-500">จำนวนห้อง</div>
                <div className="text-base sm:text-lg font-black text-slate-800 tabular-nums">
                  {uniqueClassroomCount} ห้อง
                </div>
              </div>
            </div>
          </div>

          {/* Right Cartoon Mascots */}
          <div className="flex items-end justify-center gap-1 shrink-0 select-none pointer-events-none lg:pr-12">
            <img
              src="/assets/aistudio/24_feafe487.png"
              alt="การ์ตูนนักเรียนกับคอมพิวเตอร์"
              className="w-32 h-32 sm:w-40 sm:h-40 xl:w-44 xl:h-44 object-contain drop-shadow-[0_8px_0_rgba(30,41,59,0.25)]"
            />
            <img
              src="/assets/aistudio/20_bf556e21.png"
              alt="การ์ตูนนักเรียนทักทาย"
              className="w-28 h-28 sm:w-36 sm:h-36 xl:w-40 xl:h-40 -ml-8 object-contain drop-shadow-[0_8px_0_rgba(30,41,59,0.25)]"
            />
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. GAMIFIED FILTER BAR + CERTIFICATE SEARCH STAGE         */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-slate-800 bg-gradient-to-b from-emerald-900 via-emerald-800 to-red-900 shadow-[0_6px_0_#1e293b] p-4 sm:p-7 space-y-6">
        {/* Subtle Starry & Snow Pattern Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12% 18%, #ffffff 2px, transparent 2.5px), radial-gradient(circle at 28% 72%, #fde047 2px, transparent 2.5px), radial-gradient(circle at 46% 24%, #ffffff 1.5px, transparent 2px), radial-gradient(circle at 68% 15%, #fde047 2.5px, transparent 3px), radial-gradient(circle at 82% 40%, #ffffff 2px, transparent 2.5px), radial-gradient(circle at 90% 78%, #fde047 2px, transparent 2.5px), radial-gradient(circle at 18% 48%, #ffffff 1.5px, transparent 2px)',
            backgroundSize: '360px 260px'
          }}
        />

        {/* Room Filters & Large Search Control Panel */}
        <div className="relative z-10 bg-slate-950/35 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-4 sm:p-5 space-y-4">
          {/* Room Selector Game Buttons */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-extrabold text-amber-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>ขั้นตอนที่ 1: เลือกห้องเรียน</span>
              </span>
              {shouldShowResults && (
                <span className="text-xs sm:text-sm font-bold text-sky-100 tabular-nums">
                  พบ <span className="text-amber-300 font-black">{filteredCertificates.length}</span> รายชื่อ
                </span>
              )}
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-2.5">
              {ROOM_FILTERS.map((cls) => {
                const isActive = activeRoom === cls.id;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setActiveRoom(cls.id)}
                    className={`min-h-[48px] px-2 sm:px-3 py-2.5 rounded-xl font-black text-sm sm:text-base whitespace-nowrap border-2 border-b-4 active:translate-y-1 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-orange-500 text-white border-slate-900 shadow-[0_2px_0_#1e293b]'
                        : 'bg-sky-100 hover:bg-white text-slate-800 border-slate-800'
                    }`}
                  >
                    {cls.id !== 'all' && isActive && (
                      <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-200 shrink-0 hidden sm:inline" />
                    )}
                    <span>{cls.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large Search Bar */}
          <div className="space-y-2 pt-2 border-t border-white/15">
            <label
              htmlFor="bebras-search-input"
              className="text-xs sm:text-sm font-extrabold text-amber-200 flex items-center gap-1.5"
            >
              <Search className="w-4 h-4 text-amber-300" />
              <span>ขั้นตอนที่ 2: ค้นหาจากชื่อ-นามสกุล หรือเลขที่</span>
            </label>

            <div className="relative">
              <Search className="w-5 h-5 sm:w-6 sm:h-6 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="bebras-search-input"
                type="text"
                inputMode="search"
                autoComplete="off"
                placeholder={
                  activeRoom !== 'all'
                    ? `พิมพ์เลขที่ (เช่น 1, 15) หรือชื่อนักเรียนห้อง ${activeRoom}...`
                    : 'พิมพ์ชื่อ 2–3 ตัวอักษรแรก (เช่น กฤต) หรือพิมพ์เลขที่...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-base sm:text-lg font-bold text-slate-900 placeholder:text-slate-400 pl-12 sm:pl-14 pr-12 py-3.5 sm:py-4 bg-white border-2 border-slate-800 rounded-2xl shadow-[0_4px_0_#1e293b] focus:outline-hidden focus:ring-4 focus:ring-amber-300 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-slate-100 hover:bg-red-100 text-slate-600 hover:text-red-700 flex items-center justify-center transition cursor-pointer"
                  aria-label="ล้างคำค้นหา"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Required Helper Text */}
            <div className="flex items-start gap-2 bg-white/15 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white/95 font-medium leading-relaxed">
              <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <p>
                เลือกห้องแล้วหาตามเลขที่ หรือพิมพ์ชื่อแค่ 2–3 ตัวอักษรแรกได้เลย (แสดงเฉพาะรายชื่อที่มีใบประกาศในระบบ) หากไม่พบชื่อหรือเปิดไฟล์ไม่ได้ กรุณาตรวจสอบอีเมลที่ใช้เข้าสู่ระบบหรือติดต่อครูผู้สอน
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. RESULTS / INITIAL GUIDE / EMPTY STATE                  */}
        {/* ========================================================= */}
        {!shouldShowResults ? (
          <div className="relative z-10 bg-white/95 rounded-3xl p-6 sm:p-10 text-center border-2 border-slate-800 shadow-[0_5px_0_#1e293b] space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-400 text-slate-900 flex items-center justify-center mx-auto border-2 border-slate-800 shadow-[0_3px_0_#1e293b]">
              <FileBadge2 className="w-9 h-9" />
            </div>

            <div className="space-y-2 max-w-xl mx-auto">
              <h2 className="text-lg sm:text-2xl font-black text-slate-900">
                เริ่มต้นค้นหาใบประกาศ Bebras 2026 ของหนูได้เลย!
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                กดปุ่มเลือกห้องเรียนด้านบน (<span className="font-black text-emerald-700">ป.6/1 – ป.6/7</span>) เพื่อดูรายชื่อทั้งห้อง หรือพิมพ์ชื่ออย่างน้อย <span className="font-black text-orange-600">2 ตัวอักษร</span> ในช่องค้นหาด้านบนครับ
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {ROOM_FILTERS.filter((r) => r.id !== 'all').map((cls) => (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => setActiveRoom(cls.id)}
                  className="px-4 py-2.5 rounded-xl bg-sky-100 hover:bg-amber-300 text-slate-900 font-black text-sm border-2 border-slate-800 border-b-4 active:translate-y-0.5 transition cursor-pointer"
                >
                  ห้อง {cls.label}
                </button>
              ))}
            </div>
          </div>
        ) : filteredCertificates.length === 0 ? (
          <div className="relative z-10 bg-white/95 rounded-3xl p-8 sm:p-12 text-center border-2 border-slate-800 shadow-[0_5px_0_#1e293b] space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center mx-auto border-2 border-slate-800 shadow-[0_3px_0_#1e293b]">
              <Search className="w-7 h-7" />
            </div>
            <p className="text-slate-900 font-black text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              ไม่พบรายชื่อที่ค้นหา ลองพิมพ์เฉพาะ 2–3 ตัวอักษรแรก หรือเลือกค้นหาตามห้องและเลขที่แทน
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-5 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-400 text-slate-900 font-black text-sm border-2 border-slate-800 border-b-4 active:translate-y-0.5 cursor-pointer"
                >
                  ล้างคำค้นหา
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-xl bg-sky-100 hover:bg-white text-slate-900 font-black text-sm border-2 border-slate-800 border-b-4 active:translate-y-0.5 cursor-pointer"
              >
                รีเซ็ตการค้นหา
              </button>
            </div>
          </div>
        ) : (
          <div className="relative z-10 space-y-4">
            {/* Active Result Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-white/95 rounded-2xl px-4 py-3 border-2 border-slate-800 shadow-[0_3px_0_#1e293b]">
              <div className="flex items-center gap-2 text-sm sm:text-base font-black text-slate-900">
                <Award className="w-5 h-5 text-amber-500 shrink-0" />
                <span>
                  {activeRoom === 'all'
                    ? `ผลการค้นหาทุกห้อง (${filteredCertificates.length} คน)`
                    : `รายชื่อใบประกาศ ห้อง ${activeRoom} (${filteredCertificates.length} คน)`}
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-200 text-slate-800 font-bold text-xs sm:text-sm border-2 border-slate-800 cursor-pointer transition"
              >
                ล้างตัวกรอง
              </button>
            </div>

            {/* Result Cards Grid (Strictly: room, optional no, name, Open Certificate button) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
              {filteredCertificates.map((item, idx) => {
                const displayRoom = getDisplayRoom(item.room);
                const trimmedNo = String(item.no ?? '').trim();
                const isPendingRoom = displayRoom === 'ไม่ระบุห้อง';

                return (
                  <div
                    key={`${item.room}-${trimmedNo}-${item.name}-${idx}`}
                    className="bg-white rounded-2xl border-2 border-slate-800 shadow-[0_4px_0_#1e293b] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 hover:-translate-y-0.5 transition-transform"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black border-2 border-slate-800 ${
                            isPendingRoom
                              ? 'bg-slate-200 text-slate-700'
                              : 'bg-emerald-100 text-emerald-900'
                          }`}
                        >
                          {displayRoom}
                        </span>
                        {trimmedNo && (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black bg-amber-100 text-amber-950 border-2 border-slate-800 tabular-nums">
                            เลขที่ {trimmedNo}
                          </span>
                        )}
                      </div>

                      <div className="text-base sm:text-lg font-black text-slate-900 break-words leading-snug">
                        {item.name}
                      </div>
                    </div>

                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-b from-amber-300 via-amber-400 to-orange-400 hover:from-amber-200 hover:to-amber-400 text-slate-900 font-black text-sm sm:text-base border-2 border-slate-800 border-b-4 active:translate-y-0.5 transition-all whitespace-nowrap"
                    >
                      <Award className="w-4 h-4 shrink-0" />
                      <span>เปิดใบประกาศ</span>
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
