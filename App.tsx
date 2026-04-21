import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const DoorEntrance = ({ onOpen }: { onOpen: () => void }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(onOpen, 1200);
  };

  return (
    <div className="relative flex flex-col items-center justify-between py-20 min-h-screen bg-brand-bg text-white overflow-hidden selection:bg-white selection:text-black">
      {/* Background Decorative Elements */}
      <div className="glow-effect absolute inset-0 pointer-events-none opacity-50" />
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/[0.03] -z-0" />
      <div className="absolute top-0 left-1/2 h-full w-[1px] bg-white/[0.03] -z-0" />

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 text-center"
      >
        <h1 className="text-sm tracking-[1.2em] font-light uppercase opacity-90 mb-3 ml-[1.2em]">
          PORTFOLIO
        </h1>
        <div className="w-8 h-[1px] bg-white/30 mx-auto" />
      </motion.div>

      {/* Door Section */}
      <div className="relative perspective-1200 cursor-pointer group z-10">
        {/* Outer Frame Glow/Blur */}
        <div className="absolute -inset-4 border border-white/5 rounded-t-sm pointer-events-none transition-all duration-1000 group-hover:border-white/10" />
        <div className="absolute inset-0 bg-white/10 blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-1000" />
        
        {/* Door Frame Inside */}
        <div className="absolute inset-0 bg-[#111] z-0 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full bg-gradient-to-t from-white/5 to-transparent" />
        </div>

        {/* The Door */}
        <motion.div
          onClick={handleOpen}
          className="relative w-56 h-80 wood-texture border-4 border-panel-border shadow-2xl origin-left flex flex-col p-5 gap-5 z-20"
          animate={isOpening ? { rotateY: -110 } : { rotateY: 0 }}
          transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Decorative panels */}
          <div className="flex-1 border border-panel-border bg-[#2c1e14]/20 panel-inset" />
          <div className="flex-1 border border-panel-border bg-[#2c1e14]/20 panel-inset" />
          
          {/* New Handle Design */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-yellow-200 via-yellow-500 to-yellow-800 shadow-lg border border-black/20" />
          
          {/* Subtle finish overlay */}
          <div className="absolute inset-0 bg-black/5 pointer-events-none" />
        </motion.div>
      </div>

      {/* Footer */}
      <div className="z-10 text-center flex flex-col items-center">
        <p className="text-[10px] text-white/40 tracking-[0.5em] uppercase font-medium ml-[0.5em]">
          Click the door to enter
        </p>
        <div className="mt-8 flex gap-4 justify-center items-center opacity-20">
          <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
          <span className="w-1.5 h-1.5 rounded-full border border-white"></span>
          <span className="w-1.5 h-1.5 rounded-full border border-white"></span>
        </div>
      </div>
    </div>
  );
};

const InteractiveStructure = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const circles = [
    { 
      id: 'A', cx: 0, cy: 0, r: 150, label: 'Who am I?', 
      content: {
        title: "Who am I?",
        subtitle: "Slogan",
        details: ["끊임없이 배우고, 어제보다 더 나은 오늘을 만듭니다."]
      }
    },
    { 
      id: 'B', cx: -420, cy: -320, r: 100, label: 'Affiliation',
      content: {
        title: "Affiliation",
        subtitle: "소속",
        details: ["한성대학교 창의융합대학 문학문화콘텐츠학과 25학번"]
      }
    },
    { 
      id: 'C', cx: 380, cy: -250, r: 80, label: 'Career',
      content: {
        title: "Career",
        subtitle: "이력",
        details: [
          "동인천고등학교 졸업",
          "한성대학교 입학 및 재학 중",
          "2025학년도 하계(제31기) 및 동계(제32기) 대학생 재능봉사 캠프 참여"
        ]
      }
    },
    { 
      id: 'D', cx: -350, cy: 300, r: 80, label: 'Contact',
      content: {
        title: "Contact",
        subtitle: "연락 수단",
        details: [
          "010-3908-1596",
          "whqjarms06@hansung.ac.kr"
        ]
      }
    },
    { 
      id: 'E', cx: 450, cy: 320, r: 100, label: 'Project',
      content: {
        title: "Project",
        subtitle: "참여 프로젝트",
        details: [
          "2025학년도 하계(제31기) 대학생 재능봉사 캠프",
          "2025학년도 동계(제32기) 대학생 재능봉사 캠프"
        ]
      }
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex items-center justify-center min-h-screen w-full bg-brand-bg overflow-hidden"
    >
       {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/[0.03]" />
      <div className="absolute top-0 left-1/2 h-full w-[1px] bg-white/[0.03]" />
      <div className="glow-effect absolute inset-0 pointer-events-none opacity-20" />

      <div className="relative z-10 w-full max-w-7xl h-screen flex items-center justify-center p-8">
        <svg viewBox="-600 -450 1200 900" className="w-full h-full drop-shadow-[0_0_50px_rgba(176,48,176,0.25)]">
          {/* Connecting Lines */}
          {circles.slice(1).map((circle) => (
            <motion.line
              key={`line-${circle.id}`}
              x1="0" y1="0"
              x2={circle.cx} y2={circle.cy}
              stroke="#6b1d6b"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.4 }}
              transition={{ duration: 1, delay: 0.5 + circles.indexOf(circle) * 0.1 }}
            />
          ))}

          {/* Circles / Rects */}
          {circles.map((circle) => (
            <motion.g
              key={circle.id}
              onClick={() => setSelectedId(circle.id)}
              className="cursor-pointer group"
            >
              <motion.rect
                x={circle.cx - circle.r}
                y={circle.cy - circle.r}
                width={circle.r * 2}
                height={circle.r * 2}
                rx={circle.r}
                fill="#b030b0"
                stroke="#6b1d6b"
                strokeWidth="3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                whileHover={{ rx: 32 }}
                transition={{ 
                  opacity: { duration: 0.5, delay: 0.3 + circles.indexOf(circle) * 0.1 },
                  rx: { duration: 0.4, ease: "circOut" }
                }}
              />
              <motion.text
                x={circle.cx}
                y={circle.cy}
                dy=".35em"
                textAnchor="middle"
                fill="white"
                fontSize={circle.id === 'A' ? "21" : "17"}
                className="font-bold tracking-[0.1em] pointer-events-none uppercase opacity-90 group-hover:opacity-0 transition-opacity duration-300"
              >
                {circle.label}
              </motion.text>
            </motion.g>
          ))}
        </svg>

        {/* Content Modal Overlay */}
        <AnimatePresence>
          {selectedId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 md:p-12 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedId(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, borderRadius: "80px" }}
                animate={{ scale: 1, opacity: 1, borderRadius: "40px" }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="relative w-full max-w-5xl h-fit max-h-[85vh] bg-neutral-900 border border-white/10 p-10 md:p-20 overflow-y-auto shadow-2xl scrollbar-hide"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-2 h-full bg-purple-600" />
                
                <div className="space-y-12">
                  <header className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-[1px] bg-purple-500/50" />
                      <span className="text-xs uppercase tracking-[0.5em] text-purple-400 font-bold">
                        {circles.find(c => c.id === selectedId)?.content.subtitle}
                      </span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-light tracking-tight text-white">
                      {circles.find(c => c.id === selectedId)?.content.title}
                    </h2>
                  </header>

                  <div className="space-y-8">
                    {circles.find(c => c.id === selectedId)?.content.details.map((detail, idx) => (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + idx * 0.1 }}
                        key={idx}
                        className="flex gap-6 items-start"
                      >
                        <div className="w-1.5 h-1.5 mt-3 rounded-full bg-purple-500 shrink-0" />
                        <p className="text-2xl md:text-3xl text-white/90 font-light leading-snug">
                          {detail}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Close instruction */}
                <div className="mt-20 pt-8 border-t border-white/5 flex justify-end items-center text-[12px] tracking-[0.4em] text-white/60 uppercase font-bold">
                  <button 
                    onClick={() => setSelectedId(null)}
                    className="hover:text-white transition-colors cursor-pointer border border-white/20 px-6 py-2 rounded-full hover:bg-white/5"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const PortfolioContent = () => {
  return (
    <div className="bg-brand-bg w-full">
      {/* 2번 페이지: Intro */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative min-h-screen bg-brand-bg text-white p-8 md:p-24 overflow-hidden flex items-center justify-center"
      >
        {/* Geometric Background Elements */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/[0.03]" />
        <div className="absolute top-0 left-1/2 h-full w-[1px] bg-white/[0.03]" />
        <div className="glow-effect absolute inset-0 pointer-events-none opacity-30" />

        <div className="relative z-10 w-full max-w-6xl flex flex-col md:flex-row items-center gap-16 md:gap-32">
          {/* Left Section: Info */}
          <div className="flex-1 order-2 md:order-1 text-center md:text-left space-y-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-4">
                <div className="w-8 h-[1px] bg-white/40" />
                <span className="text-[10px] uppercase tracking-[0.5em] text-white/40">Introduction</span>
              </div>
              
              <div className="space-y-4 text-center md:text-left">
                <p className="text-lg md:text-xl text-white/50 font-light tracking-widest uppercase">
                  한성대학교 문학문화콘텐츠학과
                </p>
                <h2 className="text-5xl md:text-7xl font-light tracking-tight leading-none text-white">
                  조범근
                </h2>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="relative"
            >
              <p className="text-xl md:text-2xl text-white/70 font-light italic leading-relaxed max-w-xl border-l-[1px] border-white/20 pl-8 py-2">
                "끊임없이 배우고, 어제보다 더 나은 오늘을 만듭니다."
              </p>
            </motion.div>
          </div>

          {/* Right Section: Profile Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="flex-shrink-0 order-1 md:order-2 perspective-1200"
          >
            <div className="relative w-64 h-80 md:w-80 md:h-[480px] group">
              <div className="absolute -top-6 -left-6 w-16 h-16 border-t border-l border-white/20 transition-all duration-700 group-hover:-top-4 group-hover:-left-4" />
              <div className="absolute -bottom-6 -right-6 w-16 h-16 border-b border-r border-white/20 transition-all duration-700 group-hover:-bottom-4 group-hover:-right-4" />
              
              <div className="w-full h-full border border-white/10 bg-neutral-900 rounded-sm overflow-hidden p-3 shadow-[0_0_50px_rgba(255,255,255,0.03)] transition-all duration-700 group-hover:border-white/20">
                <div className="w-full h-full bg-neutral-800 relative transition-all duration-1000">
                  <img 
                    src="/포폴 사진.jpeg"
                    alt="조범근 프로필"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="absolute -right-12 top-1/2 -translate-y-1/2 rotate-90 text-[10px] tracking-[0.6em] text-white/20 uppercase whitespace-nowrap">
                Visual Identity
              </div>
            </div>
          </motion.div>
        </div>

        {/* Navigation Hint */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.4em] text-white/30 uppercase cursor-pointer hover:text-white transition-colors"
        >
          Scroll to Explore
        </motion.div>
      </motion.div>

      {/* 3번 페이지: Interactive Structure */}
      <InteractiveStructure />
    </div>
  );
};

export default function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  return (
    <main className="font-sans antialiased selection:bg-white selection:text-black bg-brand-bg">
      <AnimatePresence mode="wait">
        {!showPortfolio ? (
          <DoorEntrance onOpen={() => setShowPortfolio(true)} />
        ) : (
          <PortfolioContent />
        )}
      </AnimatePresence>
    </main>
  );
}
