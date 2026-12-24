import React, { useEffect, useState } from 'react';
import { Announcement } from '../types';
import {
  Award,
  Bot,
  Brain,
  Calendar,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Globe,
  Hotel,
  Languages,
  Mail,
  MapPin,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
  ArrowRight,
  Building2,
  TrainFront,
  Orbit,
  Castle,
  ShoppingBag,
  Plane
} from 'lucide-react';

const PDF_BROCHURE_URL =
  'https://drive.google.com/file/d/15ShF0XpU5HHeQoV6BxFNnlmu8g6Dkj5W';

const LEARNING_PILLARS = [
  {
    icon: Brain,
    title: 'Artificial Intelligence',
    description:
      'เรียนรู้ความสำคัญของ AI และโครงสร้างพื้นฐานในการประยุกต์ใช้งานยุคปัจจุบัน ทักษะจำเป็นสำหรับพลเมืองในยุคดิจิทัลใหม่',
    accent: 'from-sky-500/15 to-blue-500/5 border-sky-200 text-sky-900',
    iconBg: 'bg-sky-100 text-sky-700'
  },
  {
    icon: Bot,
    title: 'Advanced Robotics',
    description:
      'ทำความเข้าใจระบบอัตโนมัติ หุ่นยนต์อัจฉริยะ และการเขียนโปรแกรมควบคุม ผ่านอุปกรณ์ที่ทันสมัยและใช้จริงในอุตสาหกรรม',
    accent: 'from-orange-500/15 to-amber-500/5 border-orange-200 text-orange-950',
    iconBg: 'bg-orange-100 text-orange-700'
  },
  {
    icon: Cpu,
    title: 'Hands-on STEM',
    description:
      'บูรณาการความรู้ด้านวิทยาศาสตร์ เทคโนโลยี วิศวกรรมศาสตร์ และคณิตศาสตร์ เพื่อแก้ปัญหาและสร้างนวัตกรรมร่วมกันแบบกลุ่ม',
    accent: 'from-indigo-500/15 to-slate-500/5 border-indigo-200 text-indigo-950',
    iconBg: 'bg-indigo-100 text-indigo-700'
  }
];

const SCHEDULE_DAYS = [
  {
    day: 'DAY 1',
    title: 'เดินทางสู่เมืองหางโจว & Wensan Digital Life Street',
    location: 'กรุงเทพฯ → หางโจว',
    icon: Plane,
    badgeColor: 'bg-sky-600 text-white',
    highlights: [
      'เดินทางจากกรุงเทพฯ สู่เมืองหางโจว และเข้าที่พักระดับ 4 ดาว',
      'เปิดประสบการณ์เมืองเทคโนโลยี ณ ถนน Wensan Digital Life Street'
    ]
  },
  {
    day: 'DAY 2',
    title: "Hangzhou Embodied Intelligence Center & Geely's Factory",
    location: 'เมืองหางโจว',
    icon: Building2,
    badgeColor: 'bg-orange-500 text-white',
    highlights: [
      'ช่วงเช้า: สัมผัสประสบการณ์ ณ ศูนย์จัดแสดงและทดสอบหุ่นยนต์ปัญญาประดิษฐ์เชิงกายภาพระดับสากลที่ใหญ่ที่สุดแห่งหนึ่งของจีน',
      "ช่วงบ่าย: เยี่ยมชมโรงงานผลิตรถยนต์ Geely's Factory (Geely Auto Group) ศึกษา AI & Automotive Applications และ Human Bio-signal Principles",
      'Hands-on Experience: ทดลองควบคุมแขนกลหุ่นยนต์ AI ด้วยสัญญาณกล้ามเนื้อ (EMG) ของจริง'
    ]
  },
  {
    day: 'DAY 3',
    title: 'Shanghai Science & Technology Museum',
    location: 'หางโจว → เซี่ยงไฮ้',
    icon: TrainFront,
    badgeColor: 'bg-indigo-600 text-white',
    certificate: 'ใบประกาศนียบัตรชุดที่ 1',
    highlights: [
      'เดินทางจากหางโจวไปเซี่ยงไฮ้ด้วยรถไฟความเร็วสูง',
      'สำรวจนิทรรศการโซน AI Pioneers และ Light of Wisdom พร้อมภาพยนตร์โดม 8K',
      'Maker Workshop: เจาะลึกการประกอบหุ่นยนต์เดินได้ (Mechanical Walker) ด้วยชิ้นส่วน 3D-Printed'
    ]
  },
  {
    day: 'DAY 4',
    title: 'Shanghai Astronomy Museum',
    location: 'เมืองเซี่ยงไฮ้',
    icon: Orbit,
    badgeColor: 'bg-blue-700 text-white',
    certificate: 'ใบประกาศนียบัตรชุดที่ 2',
    highlights: [
      'พิพิธภัณฑ์ดาราศาสตร์ที่ใหญ่ที่สุดในโลก ทดลองแรงโน้มถ่วง เกมจำลองอวกาศ และสื่ออินเตอร์แอกทีฟสุดล้ำ',
      'สำรวจโลกและระบบสุริยะผ่านโมเดลยักษ์ ตื่นตากับ Immersive Display กาแล็กซี หลุมดำ และเนบิวลา',
      'สัมผัสภารกิจสำรวจอวกาศ ยานจำลอง และชุดนักบินอวกาศจริง ๆ'
    ]
  },
  {
    day: 'DAY 5',
    title: 'Shanghai Disneyland',
    location: 'เมืองเซี่ยงไฮ้',
    icon: Castle,
    badgeColor: 'bg-rose-500 text-white',
    highlights: [
      'ปลดปล่อยจินตนาการ สนุกสนานกับเครื่องเล่น และตื่นตาตื่นใจไปกับความบันเทิงระดับโลก'
    ]
  },
  {
    day: 'DAY 6',
    title: 'City Tour & Shopping',
    location: 'เซี่ยงไฮ้ → กรุงเทพฯ',
    icon: ShoppingBag,
    badgeColor: 'bg-emerald-600 text-white',
    highlights: [
      'ชมสถาปัตยกรรมเมืองดิจิทัลและแลนด์มาร์คสำคัญของเซี่ยงไฮ้',
      'สรุปบทเรียน ช้อปปิ้งอิสระก่อนเดินทางกลับประเทศไทย'
    ]
  }
];

const CERTIFICATES = [
  'Shanghai Science & Technology Museum (1 ใบ)',
  'Shanghai Astronomy Museum (1 ใบ)',
  'สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง สจล. / KMITL (1 ใบ)'
];

const CARE_ITEMS = [
  {
    icon: Languages,
    title: 'ล่ามวิชาการ (Academic Interpreters)',
    desc: 'ทีมงานล่ามที่เชี่ยวชาญคำศัพท์เทคนิค คอยแปลอังกฤษ/จีนเป็นไทยอย่างแม่นยำตลอดทุกกิจกรรม'
  },
  {
    icon: Hotel,
    title: 'ที่พักและอาหาร ระดับ 4 ดาว',
    desc: 'พักผ่อนในโรงแรมระดับ 4 ดาว พร้อมอาหารคุณภาพและปลอดภัยครบทุกมื้อ'
  },
  {
    icon: ShieldCheck,
    title: 'การดูแลอย่างใกล้ชิด 24 ชั่วโมง',
    desc: 'ทีมงานพี่เลี้ยงและผู้เชี่ยวชาญดูแลความปลอดภัยและอำนวยความสะดวกตลอดการเดินทาง'
  },
  {
    icon: Sparkles,
    title: 'ผลลัพธ์จับต้องได้',
    desc: 'จัดทำ Vlog / Portfolio ส่วนตัว พร้อม Maker Workshop และใบประกาศนียบัตรรับรองรวม 3 ใบ'
  }
];

interface CampAnnouncementCardProps {
  announcement: Announcement;
  onOpenDetails: () => void;
}

export const CampAnnouncementCard: React.FC<CampAnnouncementCardProps> = ({
  announcement,
  onOpenDetails
}) => {
  const pdfHref = announcement.pdfUrl || PDF_BROCHURE_URL;

  return (
    <div className="md:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1530] via-[#10214a] to-[#1a2f63] text-white border-2 border-[#0b1530] shadow-xl">
      {/* Subtle Geometric Tech Accents matching brochure */}
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-sky-400/15 blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20px 20px, #93c5fd 1.5px, transparent 1.5px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Top accent stripe */}
      <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-amber-400 to-sky-400" />

      <div className="relative z-10 p-6 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left Main Content */}
        <div className="lg:col-span-8 space-y-4">
          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-extrabold shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ประกาศสำคัญ · กิจกรรมพิเศษ</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 border border-white/25 text-sky-100 text-xs font-bold backdrop-blur-sm">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>KMITL × BEYOND SKILL</span>
            </span>
          </div>

          {/* Title & Tagline */}
          <div className="space-y-1.5">
            <p className="text-xs sm:text-sm font-bold tracking-wide text-orange-300 uppercase">
              Explore the World of AI and Advanced Robotics
            </p>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-snug">
              โครงการ AI &amp; Robotics Youth Camp
              <span className="block sm:inline text-sky-200 sm:ml-2">
                : Shanghai–Hangzhou
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
              เปิดโลก AI และวิทยาการหุ่นยนต์เปลี่ยนโลก (เซี่ยงไฮ้ - หางโจว) ออกแบบและรับรองหลักสูตรทางวิชาการโดยคณาจารย์จากสถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (สจล. / KMITL)
            </p>
          </div>

          {/* Quick Fact Chips */}
          <div className="flex flex-wrap gap-2 text-xs sm:text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300/40 text-amber-200">
              <Calendar className="w-4 h-4 text-amber-300 shrink-0" />
              <span>26–31 มีนาคม 2570 (6 วัน 5 คืน)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-400/15 border border-sky-300/30 text-sky-100">
              <MapPin className="w-4 h-4 text-sky-300 shrink-0" />
              <span>เซี่ยงไฮ้ &amp; หางโจว, จีน</span>
            </span>
          </div>

          {/* 3 Learning Pillars Compact Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            {[
              { icon: Brain, label: 'Artificial Intelligence' },
              { icon: Bot, label: 'Advanced Robotics' },
              { icon: Cpu, label: 'Hands-on STEM' }
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs"
                >
                  <div className="w-7 h-7 rounded-lg bg-orange-500/25 text-orange-300 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-white leading-tight">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenDetails}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-black text-sm shadow-lg shadow-orange-950/40 active:scale-97 transition cursor-pointer"
            >
              <span>ดูรายละเอียด &amp; กำหนดการ 6 วัน</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={pdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-sm transition backdrop-blur-sm"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>ดาวน์โหลดโบรชัวร์ PDF</span>
              <ExternalLink className="w-3.5 h-3.5 text-sky-200" />
            </a>
          </div>
        </div>

        {/* Right Highlight Summary Panel */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-white/95 text-slate-900 rounded-2xl p-5 shadow-2xl border-2 border-amber-300/70 space-y-4">
            {/* Price Box */}
            <div className="bg-gradient-to-br from-[#0b1530] to-[#1a2f63] text-white rounded-xl p-4 text-center space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                ค่าลงทะเบียนเพียง
              </div>
              <div className="text-3xl font-black tracking-tight tabular-nums text-white">
                69,000 <span className="text-base font-bold text-sky-200">บาท</span>
              </div>
              <div className="text-[11px] text-slate-200 leading-snug">
                รวมตั๋วเครื่องบิน ที่พัก 4 ดาว อาหาร กิจกรรม และประกันการเดินทาง
              </div>
            </div>

            {/* Certificates Checklist */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-orange-500 shrink-0" />
                <span>รับใบประกาศนียบัตรรวม 3 ใบ</span>
              </div>
              <ul className="space-y-1.5 text-[11px] sm:text-xs text-slate-600 font-medium">
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Shanghai Science &amp; Technology Museum</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Shanghai Astronomy Museum</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>สถาบันเทคโนโลยีพระจอมเกล้าฯ (สจล. / KMITL)</span>
                </li>
              </ul>
            </div>

            {/* Academic Lead */}
            <div className="pt-2.5 border-t border-slate-200 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                  ผู้รับรองหลักสูตรและวิทยากร
                </div>
                <div className="text-xs font-extrabold text-slate-900 truncate">
                  ศ. ดร.ธีรวัฒน์ ประกอบผล (สจล.)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface CampDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl?: string;
}

export const CampDetailModal: React.FC<CampDetailModalProps> = ({
  isOpen,
  onClose,
  pdfUrl = PDF_BROCHURE_URL
}) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'schedule' | 'contact'>(
    'overview'
  );

  useEffect(() => {
    if (!isOpen) return;
    setActiveSection('overview');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="รายละเอียดโครงการ AI & Robotics Youth Camp Shanghai-Hangzhou"
    >
      <div
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border-2 border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative bg-gradient-to-br from-[#0b1530] via-[#10214a] to-[#1a2f63] text-white px-5 py-5 sm:px-7 sm:py-6 shrink-0">
          <div className="h-1 absolute top-0 left-0 right-0 bg-gradient-to-r from-orange-500 via-amber-400 to-sky-400" />
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-500 text-white text-[11px] font-extrabold">
                  KMITL × BEYOND SKILL
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/35 text-[11px] font-bold">
                  <Calendar className="w-3 h-3" />
                  26–31 มีนาคม 2570
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-400/20 text-sky-100 border border-sky-300/30 text-[11px] font-bold">
                  69,000 บาท
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                AI &amp; Robotics Youth Camp : Shanghai–Hangzhou
              </h2>
              <p className="text-xs sm:text-sm text-sky-200 font-medium">
                เปิดโลก AI และวิทยาการหุ่นยนต์เปลี่ยนโลก · โดย Be Amazing Edutainment Co., Ltd.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition shrink-0 cursor-pointer"
              aria-label="ปิดหน้าต่าง"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Section Tabs */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'ภาพรวม & หลักสูตร' },
              { id: 'schedule', label: 'กำหนดการ 6 วัน 5 คืน' },
              { id: 'contact', label: 'การดูแล & ติดต่อสอบถาม' }
            ].map((tab) => {
              const active = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id as typeof activeSection)}
                  className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                    active
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'bg-white/10 text-sky-100 hover:bg-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 bg-slate-50/70">
          {activeSection === 'overview' && (
            <>
              {/* 3 Learning Pillars */}
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-orange-500" />
                  <span>3 โปรแกรมการเรียนรู้แห่งอนาคต</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {LEARNING_PILLARS.map((p) => {
                    const Icon = p.icon;
                    return (
                      <div
                        key={p.title}
                        className={`rounded-2xl p-4 bg-gradient-to-br border ${p.accent} space-y-2`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${p.iconBg}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="font-black text-sm text-slate-900">{p.title}</h4>
                        <p className="text-xs text-slate-700 leading-relaxed">{p.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Academic Endorsement & Lead */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-extrabold text-orange-600 uppercase tracking-wide">
                  <UserCheck className="w-4 h-4" />
                  <span>ผู้รับรองหลักสูตรในโครงการ</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-5 space-y-1">
                    <h4 className="text-lg font-black text-slate-900">
                      ศ. ดร.ธีรวัฒน์ ประกอบผล
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium">
                      อาจารย์จากสถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (สจล. / KMITL)
                    </p>
                  </div>
                  <div className="md:col-span-7 space-y-1.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>ผู้รับรองหลักสูตรทางด้านวิชาการอย่างเป็นทางการ</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>ผู้สอนและถ่ายทอดความรู้ตลอดการเดินทาง</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>ดูแลประสบการณ์การเรียนรู้ของนักเรียนอย่างใกล้ชิด</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Certificates + Price Included */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-amber-200 p-5 space-y-3 shadow-xs">
                  <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-500" />
                    <span>รับรองผลการเรียนรู้ด้วยใบประกาศ 3 ใบ</span>
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
                    {CERTIFICATES.map((cert) => (
                      <li key={cert} className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-[#0b1530] to-[#1a2f63] text-white rounded-2xl p-5 space-y-3 shadow-xs">
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wide">
                    ค่าใช้จ่ายตลอดโครงการ
                  </div>
                  <div className="text-3xl font-black tabular-nums">
                    69,000 <span className="text-base font-bold text-sky-200">บาท</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    รวมตั๋วเครื่องบิน ที่พักโรงแรมระดับ 4 ดาว อาหารครบทุกมื้อ ค่าเข้าชมและกิจกรรม Workshop ทั้งหมด ล่ามวิชาการ และประกันการเดินทาง
                  </p>
                  <div className="text-[11px] text-sky-200 font-semibold pt-1">
                    📍 เซี่ยงไฮ้ &amp; หางโจว ประเทศจีน · 26–31 มีนาคม 2570
                  </div>
                </div>
              </div>
            </>
          )}

          {activeSection === 'schedule' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-black text-slate-900">
                  กำหนดการเดินทางและกิจกรรม (26–31 มีนาคม 2570)
                </h3>
                <span className="text-xs font-bold text-slate-500">
                  รวม 6 วัน 5 คืน
                </span>
              </div>

              <div className="space-y-3">
                {SCHEDULE_DAYS.map((d) => {
                  const Icon = d.icon;
                  return (
                    <div
                      key={d.day}
                      className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row gap-3.5 shadow-2xs hover:border-orange-300 transition"
                    >
                      <div className="flex sm:flex-col items-center sm:items-start gap-2.5 sm:w-28 shrink-0">
                        <span className={`px-3 py-1 rounded-xl text-xs font-black tracking-wide ${d.badgeColor}`}>
                          {d.day}
                        </span>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                          <Icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{d.location}</span>
                        </div>
                      </div>

                      <div className="flex-1 space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm sm:text-base font-black text-slate-900">
                            {d.title}
                          </h4>
                          {d.certificate && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold border border-amber-300">
                              <Award className="w-3 h-3 text-amber-600" />
                              <span>{d.certificate}</span>
                            </span>
                          )}
                        </div>
                        <ul className="space-y-1 text-xs sm:text-sm text-slate-600 leading-relaxed list-disc pl-5">
                          {d.highlights.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeSection === 'contact' && (
            <div className="space-y-5">
              {/* Care & Safety */}
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-black text-slate-900">
                  ดูแลอย่างมืออาชีพ ปลอดภัย ไร้กังวล
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {CARE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start gap-3 shadow-2xs"
                      >
                        <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-black text-slate-900">{item.title}</h4>
                          <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Organizer Contact Info */}
              <div className="bg-white rounded-2xl border-2 border-[#10214a]/15 p-5 space-y-4">
                <div className="space-y-0.5">
                  <h4 className="text-base font-black text-[#0b1530]">
                    ช่องทางติดต่อสอบถามผู้จัดโครงการ
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    BEYOND SKILL by Be Amazing Edutainment Co., Ltd.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <a
                    href="tel:0626289156"
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-300 transition font-bold text-slate-800"
                  >
                    <Phone className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>โทร: 062-628-9156</span>
                  </a>

                  <a
                    href="mailto:beamazingteam@gmail.com"
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-300 transition font-bold text-slate-800 truncate"
                  >
                    <Mail className="w-4 h-4 text-orange-600 shrink-0" />
                    <span className="truncate">beamazingteam@gmail.com</span>
                  </a>

                  <a
                    href="https://www.beamazing.co.th"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition font-bold text-slate-800"
                  >
                    <Globe className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>www.beamazing.co.th</span>
                  </a>

                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800">
                    <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>FB: BEYOND SKILL · IG: BEYONDSKILL.IG</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-4 sm:px-7 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-sm transition cursor-pointer"
          >
            ปิดหน้าต่าง
          </button>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0b1530] to-[#1a2f63] hover:from-[#10214a] hover:to-[#244080] text-white font-bold text-sm shadow-md transition"
          >
            <Download className="w-4 h-4 text-amber-300" />
            <span>เปิด / ดาวน์โหลดเอกสารโบรชัวร์ PDF (18 หน้า)</span>
            <ExternalLink className="w-3.5 h-3.5 text-sky-200" />
          </a>
        </div>
      </div>
    </div>
  );
};
