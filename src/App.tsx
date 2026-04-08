import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Users, 
  Calendar, 
  Play, 
  ChevronRight, 
  ChevronLeft, 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube,
  Zap,
  Star,
  Award,
  Shield,
  MapPin,
  Clock
} from 'lucide-react';

// --- Constants & Data ---
const TEAM_NAME = "CHENNAI SUPER KINGS";
const YELLOW = "#FDB913";
const BLUE = "#0047A0";
const BG = "#060810";

const SQUAD = [
  { id: 1, name: "MS DHONI", role: "Wicketkeeper Batsman", stats: { matches: 250, runs: 5082, sr: 135.92 }, img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1200" },
  { id: 2, name: "RUTURAJ GAIKWAD", role: "Opening Batsman", stats: { matches: 52, runs: 1797, sr: 135.52 }, img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200" },
  { id: 3, name: "RAVINDRA JADEJA", role: "All-Rounder", stats: { matches: 226, wickets: 152, sr: 128.5 }, img: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=1200" },
  { id: 4, name: "SHIVAM DUBE", role: "All-Rounder", stats: { matches: 51, runs: 1106, sr: 141.79 }, img: "https://images.unsplash.com/photo-1593766788306-28561086694e?auto=format&fit=crop&q=80&w=1200" },
  { id: 5, name: "AJINKYA RAHANE", role: "Top-order Batsman", stats: { matches: 172, runs: 4400, sr: 123.4 }, img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1201" },
  { id: 6, name: "DEEPAK CHAHAR", role: "Bowler", stats: { matches: 73, wickets: 72, econ: 7.93 }, img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1201" },
  { id: 7, name: "MATHESHA PATHIRANA", role: "Bowler", stats: { matches: 14, wickets: 21, econ: 8.01 }, img: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=1201" },
  { id: 8, name: "MAHEESH THEEKSHANA", role: "Bowler", stats: { matches: 22, wickets: 23, econ: 7.77 }, img: "https://images.unsplash.com/photo-1593766788306-28561086694e?auto=format&fit=crop&q=80&w=1201" },
  { id: 9, name: "MOEEN ALI", role: "All-Rounder", stats: { matches: 59, runs: 1034, wickets: 33 }, img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1202" },
  { id: 10, name: "DARYL MITCHELL", role: "All-Rounder", stats: { matches: 10, runs: 250, sr: 135.0 }, img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1202" },
  { id: 11, name: "RACHIN RAVINDRA", role: "All-Rounder", stats: { matches: 10, runs: 222, sr: 160.8 }, img: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=1202" },
  { id: 12, name: "SAMEER RIZVI", role: "Batsman", stats: { matches: 8, runs: 15, sr: 115.3 }, img: "https://images.unsplash.com/photo-1593766788306-28561086694e?auto=format&fit=crop&q=80&w=1202" },
];

const FIXTURES = [
  { vs: "MI", date: "APR 12", time: "19:30 IST", venue: "WANKHEDE STADIUM", status: "UPCOMING" },
  { vs: "RCB", date: "APR 15", time: "19:30 IST", venue: "M.A. CHIDAMBARAM", status: "LIVE" },
  { vs: "GT", date: "APR 18", time: "19:30 IST", venue: "NARENDRA MODI STADIUM", status: "UPCOMING" },
];

const TITLES = [
  { year: "2010", label: "CHAMPIONS" },
  { year: "2011", label: "CHAMPIONS" },
  { year: "2018", label: "CHAMPIONS" },
  { year: "2021", label: "CHAMPIONS" },
  { year: "2023", label: "CHAMPIONS" },
];

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, .player-card, .stat-card-angled')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div 
        className="fixed top-0 left-0 w-2 h-2 bg-csk-yellow rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100"
        style={{ left: position.x, top: position.y, transform: `translate(-50%, -50%) scale(${isHovering ? 2.5 : 1})` }}
      />
      <div 
        className="fixed top-0 left-0 w-10 h-10 border border-csk-yellow/30 rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
        style={{ left: position.x, top: position.y, transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`, opacity: isHovering ? 0.5 : 1 }}
      />
    </>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[1000] px-10 h-[72px] flex items-center justify-between transition-all duration-400 ${isScrolled ? 'bg-csk-bg/92 backdrop-blur-xl border-b border-csk-yellow/15' : 'bg-transparent'}`}>
      <a href="#" className="flex items-center">
        <img 
          src="https://upload.wikimedia.org/wikipedia/en/2/2b/Chennai_Super_Kings_Logo.svg" 
          alt="CSK Logo" 
          className="h-12 w-auto object-contain drop-shadow-[0_0_12px_rgba(253,185,19,0.5)]"
          referrerPolicy="no-referrer"
        />
      </a>
      
      <ul className="hidden lg:flex items-center gap-8 list-none">
        {['Legacy', 'Squad', 'Fixtures', 'Titles', 'Fan Zone'].map((item) => (
          <li key={item}>
            <a 
              href={`#${item.toLowerCase().replace(' ', '')}`} 
              className="font-heading font-semibold text-[15px] tracking-[1.5px] uppercase hover:text-csk-yellow transition-colors"
            >
              {item}
            </a>
          </li>
        ))}
        <li>
          <span className="flex items-center gap-1.5 bg-csk-yellow/12 border border-csk-yellow/40 px-3 py-1 rounded font-heading text-[13px] font-bold tracking-[2px] text-csk-yellow uppercase">
            <span className="w-[7px] h-[7px] bg-[#ff3b3b] rounded-full animate-pulse"></span>
            Live
          </span>
        </li>
      </ul>

      <a href="#battle" className="btn-angled bg-csk-yellow text-black font-heading font-extrabold text-sm tracking-[2px] uppercase py-2.5 px-6 hover:bg-white hover:-translate-y-0.5 transition-all">
        Get Tickets
      </a>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const bgTextY = useTransform(scrollY, [0, 500], [0, 150]);
  const playerY = useTransform(scrollY, [0, 500], [0, 75]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-csk-bg">
      {/* Animated Grid */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        style={{ 
          backgroundImage: 'linear-gradient(rgba(253,185,19,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(253,185,19,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          y: useTransform(scrollY, [0, 1000], [0, 100])
        }}
      />
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-csk-bg)_80%)] z-[1]"></div>
      
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(253,185,19,0.15)_0%,transparent_70%)] z-[1]"
        animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div 
        style={{ y: bgTextY, opacity }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-[2]"
      >
        <h1 className="font-heading font-black italic text-[clamp(120px,18vw,260px)] text-transparent leading-[0.85] tracking-[-4px]" style={{ WebkitTextStroke: '1px rgba(253,185,19,0.12)' }}>
          SUPER<br />KINGS
        </h1>
      </motion.div>

      <div className="relative z-[5] w-full grid grid-cols-1 lg:grid-cols-2 items-center min-h-screen pt-[72px]">
        <div className="pl-6 lg:pl-20 py-20 flex flex-col gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2.5 font-heading text-xs font-bold tracking-[4px] text-csk-yellow uppercase"
          >
            <span className="w-[30px] h-0.5 bg-csk-yellow"></span>
            IPL 2026 Season
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black italic text-[clamp(52px,6vw,88px)] leading-[0.92] uppercase text-white tracking-[-1px]"
          >
            Whistle<br />
            <span className="text-csk-yellow block">Podu</span>
            Forever
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-csk-muted leading-[1.7] max-w-[380px] font-light"
          >
            Five-time IPL Champions. One legendary city. A pride that never sleeps.
            The Yellow Army roars through every season with relentless fire.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3 flex-wrap"
          >
            {[
              { n: '5×', l: 'Champions' },
              { n: '10', l: 'Finals Reached' },
              { n: '237', l: 'Wins' },
              { n: '18+', l: 'Seasons' }
            ].map((stat) => (
              <div key={stat.l} className="stat-card-angled bg-csk-yellow/8 border border-csk-yellow/25 p-[10px_18px] flex flex-col gap-0.5 hover:bg-csk-yellow/15 hover:border-csk-yellow/50 transition-all">
                <span className="font-heading font-black text-[28px] text-csk-yellow leading-none">{stat.n}</span>
                <span className="text-[10px] font-semibold tracking-[2px] uppercase text-csk-muted">{stat.l}</span>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 items-center"
          >
            <a href="#squad" className="btn-primary bg-csk-yellow text-black font-heading font-extrabold text-sm tracking-[2px] uppercase p-[14px_32px] hover:bg-white hover:-translate-y-0.5 transition-all">
              Meet The Lions
            </a>
            <a href="#legacy" className="btn-angled border border-csk-yellow/40 text-csk-yellow font-heading font-bold text-sm tracking-[2px] uppercase p-[14px_28px] hover:bg-csk-yellow/10 transition-all">
              Our Legacy
            </a>
          </motion.div>
        </div>

        <div className="relative h-full flex items-end justify-end overflow-hidden pr-6 lg:pr-20">
          <motion.div 
            style={{ y: playerY }}
            className="relative h-[92%] flex items-end"
          >
            <div className="relative h-[95%] aspect-[3/4] border-2 border-csk-yellow/40 rounded-[60px] overflow-hidden bg-gradient-to-b from-csk-yellow/20 via-transparent to-transparent shadow-[0_0_120px_rgba(253,185,19,0.25)] group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(253,185,19,0.3)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <img 
                src="https://storage.googleapis.com/m-infra.appspot.com/public/images/2977464a-2545-4752-9598-1e428236087b.png" 
                className="h-full w-full object-cover object-center drop-shadow-[0_0_60px_rgba(253,185,19,0.3)] z-[3] transition-transform duration-700 group-hover:scale-105"
                alt="MS Dhoni"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1200";
                }}
              />
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[150px] bg-[radial-gradient(ellipse,rgba(253,185,19,0.4)_0%,transparent_70%)] z-[2] blur-[30px]"></div>
          </motion.div>
          <div className="absolute right-[-20px] bottom-[-20px] font-heading font-black italic text-[300px] text-transparent leading-none z-[1]" style={{ WebkitTextStroke: '2px rgba(253,185,19,0.08)' }}>
            7
          </div>
        </div>
      </div>
    </section>
  );
};

const MarqueeStrip = () => (
  <div className="bg-csk-yellow py-3 overflow-hidden whitespace-nowrap relative z-10">
    <div className="flex">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex items-center"
      >
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center">
            {[
              "Whistle Podu",
              "Chennai Super Kings",
              "5× Champions",
              "Thala Forever",
              "Yellow Army",
              "IPL 2026",
              "Roar Of The Lions"
            ].map((text) => (
              <span key={text} className="font-heading font-extrabold italic text-base tracking-[3px] uppercase text-black px-10 flex items-center gap-5">
                {text} <span className="opacity-40 text-[8px]">◆</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  </div>
);

const ScoreTicker = () => (
  <div className="bg-csk-bg2 border-y-2 border-csk-yellow/20 py-3.5 px-10 flex items-center gap-6 overflow-hidden">
    <span className="bg-[#ff3b3b] text-white font-heading font-extrabold text-xs tracking-[2px] px-3 py-1 whitespace-nowrap animate-pulse">
      LIVE
    </span>
    <div className="overflow-hidden flex-1">
      <motion.div 
        animate={{ x: [0, -1200] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="inline-flex gap-16 whitespace-nowrap"
      >
        {[...Array(2)].map((_, i) => (
          <React.Fragment key={i}>
            {[
              { teams: ["CSK", "KKR"], score: "186/4 (18.2)", status: "In Progress — Chepauk" },
              { teams: ["RCB", "CSK"], score: "229/3 | 186", status: "RCB won by 43 runs" },
              { teams: ["PBKS", "CSK"], score: "201/5 | 196/6", status: "PBKS won by 5 wkts" },
              { teams: ["CSK", "KKR"], score: "Upcoming", status: "Apr 14, 7:30 PM • Chepauk" },
            ].map((match, idx) => (
              <div key={idx} className="inline-flex items-center gap-4 font-heading text-[15px] font-semibold tracking-[1px]">
                <span className="text-csk-text">{match.teams[0]}</span>
                <span className="text-csk-yellow font-extrabold">{match.score}</span>
                <span className="text-csk-muted text-[11px] font-normal">vs</span>
                <span className="text-csk-text">{match.teams[1]}</span>
                <span className="text-[#4caf50] text-[11px] font-normal ml-2">{match.status}</span>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  </div>
);

const LegacySection = () => (
  <section id="legacy" className="section-pad bg-csk-bg2 relative overflow-hidden">
    <div className="absolute font-heading font-black italic text-[220px] text-transparent right-[-20px] top-1/2 -translate-y-1/2 select-none pointer-events-none whitespace-nowrap" style={{ WebkitTextStroke: '1px rgba(253,185,19,0.04)' }}>
      LEGACY
    </div>
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
      <div className="legacy-text">
        <div className="section-tag">Our Story</div>
        <h2 className="section-title">
          Built On<br />
          <span className="text-csk-yellow">Steel &</span><br />
          Sunshine
        </h2>
        <p className="text-[15px] text-csk-muted leading-[1.9] max-w-[480px] mb-5 font-light">
          Chennai Super Kings were born in 2008 — and within two years, they had already conquered
          the IPL. Under the calm genius of MS Dhoni, they forged a culture of consistency that
          no other franchise has matched.
        </p>
        <p className="text-[15px] text-csk-muted leading-[1.9] max-w-[480px] mb-5 font-light">
          Even when banned for two seasons, CSK returned to win the title. They don't rebuild —
          they reload. The Yellow Jersey is not just a uniform. It is a covenant between
          a city and its lions.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { n: '5', l: 'IPL Titles' },
          { n: '10', l: 'Finals Played' },
          { n: '237', l: 'All-Time Wins' },
          { n: '18', l: 'Seasons Strong' }
        ].map((stat) => (
          <div key={stat.l} className="stat-card-angled bg-csk-bg3 border border-csk-yellow/12 p-[28px_24px] relative overflow-hidden hover:border-csk-yellow/40 hover:-translate-y-1 transition-all">
            <div className="absolute top-0 left-0 w-[3px] h-full bg-csk-yellow"></div>
            <div className="font-heading font-black text-[52px] text-csk-yellow leading-none mb-1.5">{stat.n}</div>
            <div className="text-xs font-medium tracking-[1px] uppercase text-csk-muted">{stat.l}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SquadGrid = () => {
  return (
    <section id="squad" className="section-pad bg-csk-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="section-tag">IPL 2026</div>
        <h2 className="section-title mb-12">The <span className="text-csk-yellow">Lions</span><br />Squad</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-12">
          {/* Featured MS Dhoni Card */}
          <div className="lg:col-span-2 lg:row-span-2 relative overflow-hidden bg-csk-bg3 border border-csk-yellow/8 min-h-[560px] flex items-end group">
            <div className="absolute inset-0 bg-gradient-to-br from-csk-bg2 to-csk-bg3"></div>
            
            <img 
              src="https://www.chennaisuperkings.com/CSK_WEB/assets/images/players/MS-Dhoni.png" 
              className="absolute bottom-0 right-0 h-[95%] w-auto object-contain z-[2] transition-all duration-700 group-hover:scale-105 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
              alt="MS Dhoni"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1200";
                e.currentTarget.className = "absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-110 group-hover:scale-100";
              }}
            />

            <div className="absolute bottom-0 left-0 right-0 h-[70%] bg-gradient-to-t from-csk-bg via-csk-bg/95 to-transparent z-[3]"></div>
            <div className="absolute top-4 right-4 font-heading font-black text-[120px] text-transparent leading-none z-[1]" style={{ WebkitTextStroke: '1px rgba(253,185,19,0.1)' }}>7</div>
            <div className="absolute top-4 left-4 z-[4] bg-csk-yellow/12 border border-csk-yellow/25 p-[3px_8px] text-[10px] font-bold tracking-[1px] text-csk-yellow font-heading">IND</div>
            <div className="absolute top-0 right-0 w-0 h-0 border-l-[24px] border-l-transparent border-t-[24px] border-t-csk-yellow z-[4] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative z-[4] p-10 w-full group-hover:-translate-y-2 transition-transform">
              <div className="font-heading text-xs font-bold tracking-[3px] text-csk-yellow uppercase mb-1">Captain · Wicket Keeper</div>
              <div className="font-heading font-black italic text-[44px] uppercase text-white leading-none">MS Dhoni</div>
              <div className="flex gap-4 mt-3 opacity-0 translate-y-2.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <div className="text-center">
                  <div className="font-heading font-extrabold text-lg text-csk-yellow leading-none">5</div>
                  <div className="text-[10px] text-csk-muted tracking-[1px]">Titles</div>
                </div>
                <div className="text-center">
                  <div className="font-heading font-extrabold text-lg text-csk-yellow leading-none">5082</div>
                  <div className="text-[10px] text-csk-muted tracking-[1px]">Runs</div>
                </div>
                <div className="text-center">
                  <div className="font-heading font-extrabold text-lg text-csk-yellow leading-none">135+</div>
                  <div className="text-[10px] text-csk-muted tracking-[1px]">Sixes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Squad Members */}
          {SQUAD.filter(p => p.id !== 1).slice(0, 6).map((player) => (
            <div key={player.id} className="relative overflow-hidden bg-csk-bg3 border border-csk-yellow/8 min-h-[280px] flex items-end group">
              <div className="absolute inset-0 bg-gradient-to-br from-csk-bg2 to-csk-bg3"></div>
              
              <img 
                src={player.img} 
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-110 group-hover:scale-100" 
                alt={player.name}
                referrerPolicy="no-referrer"
              />

              <div className="absolute bottom-0 left-0 right-0 h-[70%] bg-gradient-to-t from-csk-bg via-csk-bg/95 to-transparent z-[2]"></div>
              <div className="absolute top-4 right-4 font-heading font-black text-[64px] text-transparent leading-none z-[1]" style={{ WebkitTextStroke: '1px rgba(253,185,19,0.1)' }}>{player.id + 10}</div>
              <div className="absolute top-0 right-0 w-0 h-0 border-l-[24px] border-l-transparent border-t-[24px] border-t-csk-yellow z-[4] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-[3] p-5 w-full group-hover:-translate-y-2 transition-transform">
                <div className="font-heading text-[11px] font-bold tracking-[3px] text-csk-yellow uppercase mb-1">{player.role.split(' ')[0]}</div>
                <div className="font-heading font-black italic text-[28px] uppercase text-white leading-none">{player.name}</div>
                <div className="flex gap-4 mt-3 opacity-0 translate-y-2.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <div className="text-center">
                    <div className="font-heading font-extrabold text-lg text-csk-yellow leading-none">{player.stats.runs || player.stats.wickets}</div>
                    <div className="text-[10px] text-csk-muted tracking-[1px]">{player.stats.runs ? 'Runs' : 'Wkts'}</div>
                  </div>
                  <div className="text-center">
                    <div className="font-heading font-extrabold text-lg text-csk-yellow leading-none">{player.stats.sr || player.stats.econ}</div>
                    <div className="text-[10px] text-csk-muted tracking-[1px]">{player.stats.sr ? 'SR' : 'Econ'}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SHOWCASE_CARDS = [
  { title: "CAPTAIN'S LOG", desc: "The journey of the greatest finisher.", img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1200" },
  { title: "YOUNG BLOOD", desc: "The future of the yellow army.", img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200" },
  { title: "THE FINISHER", desc: "Cool under pressure, every single time.", img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1201" },
  { title: "SPIN WIZARD", desc: "Turning the game on its head.", img: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=1200" },
  { title: "OPENING ROAR", desc: "Setting the stage with explosive starts.", img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1201" },
  { title: "ALL-ROUNDER ACE", desc: "Dominating with both bat and ball.", img: "https://images.unsplash.com/photo-1593766788306-28561086694e?auto=format&fit=crop&q=80&w=1200" },
  { title: "WALL OF CHENNAI", desc: "Impenetrable defense in the field.", img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1202" },
  { title: "SPEED DEMON", desc: "Clocking 150+ with lethal precision.", img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1202" },
  { title: "TACTICAL GENIUS", desc: "Masterminding victories from the dugout.", img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1203" },
  { title: "THE NEW ERA", desc: "Leading the next generation of lions.", img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1203" },
  { title: "CHEPAUK FORTRESS", desc: "Where opponents come to fear the roar.", img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1204" },
  { title: "WHISTLE PODU", desc: "The heartbeat of millions of fans.", img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1204" },
];

const PlayerShowcase = () => {
  return (
    <section id="players" className="section-pad bg-csk-bg2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="section-tag">Player Spotlight</div>
        <h2 className="section-title mb-12">Lions <span className="text-csk-yellow">In Focus</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {[
            { id: 31, name: "Ruturaj", surname: "Gaikwad", role: "Opening Batsman · Captain", stats: { runs: 2847, tons: 4, sr: 138 }, img: "https://www.chennaisuperkings.com/CSK_WEB/assets/images/players/Ruturaj-Gaikwad.png" },
            { id: 8, name: "Ravindra", surname: "Jadeja", role: "All-Rounder · Sir Jadeja", stats: { wkts: 137, runs: 2659, econ: 11.7 }, img: "https://www.chennaisuperkings.com/CSK_WEB/assets/images/players/Ravindra-Jadeja.png" },
          ].map((player) => (
            <div key={player.id} className="player-card relative h-[480px] overflow-hidden bg-csk-bg3 border border-csk-yellow/10 group">
              <div className="player-card-inner relative h-full flex items-end">
                <div className="player-card-bg-name absolute font-heading font-black italic text-[110px] text-transparent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap select-none z-[1]" style={{ WebkitTextStroke: '1px rgba(253,185,19,0.08)' }}>
                  {player.surname.toUpperCase()}
                </div>
                
                <img 
                  src={player.img} 
                  className="absolute bottom-0 right-0 h-[90%] w-auto object-contain z-[2] transition-all duration-700 group-hover:scale-105 drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]" 
                  alt={player.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />

                <div className="player-card-gradient absolute bottom-0 left-0 right-0 h-[75%] bg-gradient-to-t from-csk-bg via-csk-bg/90 to-transparent z-[3]"></div>
                <div className="player-card-side absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-csk-yellow to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-[4]"></div>
                <div className="player-card-num absolute right-8 top-8 font-heading font-black text-[100px] text-transparent leading-none z-[1]" style={{ WebkitTextStroke: '1px rgba(253,185,19,0.1)' }}>
                  {player.id}
                </div>
                
                <div className="player-card-info relative z-[4] p-8 w-full group-hover:-translate-y-2 transition-transform">
                  <div className="pc-role font-heading text-[11px] font-bold tracking-[4px] text-csk-yellow uppercase mb-1.5">{player.role}</div>
                  <div className="pc-name font-heading font-black italic text-[52px] uppercase text-white leading-[0.9] mb-4">
                    {player.name}<br />{player.surname}
                  </div>
                  <div className="pc-stats flex gap-6 pt-4 border-t border-csk-yellow/15">
                    {Object.entries(player.stats).map(([key, val]) => (
                      <div key={key} className="flex flex-col gap-0.5">
                        <span className="font-heading font-extrabold text-[22px] text-csk-yellow leading-none">{val}</span>
                        <span className="text-[9px] tracking-[2px] uppercase text-csk-muted">{key === 'wkts' ? 'Wickets' : key === 'runs' ? 'Runs' : key === 'tons' ? 'Centuries' : key === 'sr' ? 'Strike Rate' : 'Economy'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Timeline = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="Timeline" className="section-pad bg-csk-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="section-tag">History</div>
        <h2 className="section-title">Season <span className="text-csk-yellow">Timeline</span></h2>
        <p className="text-csk-muted text-[13px] mt-2 font-light">Explore every chapter of the yellow army ›</p>
      </div>
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-0 px-6 lg:px-20 pb-16 no-scrollbar cursor-grab active:cursor-grabbing"
      >
        {[
          { year: 2010, event: "Champions — beat MI by 22 runs. Dhoni's first title.", champion: true },
          { year: 2011, event: "Runners-Up. Raina's heroics not enough in final.", champion: false },
          { year: 2011, event: "CLT20 Champions — global glory for the yellow army.", champion: true },
          { year: 2018, event: "Back from ban. Champions again. Dhoni magic. Watson 117*.", champion: true },
          { year: 2019, event: "Runners-Up. Mumbai wins on last-ball thriller.", champion: false },
          { year: 2020, event: "Rare miss. Finished 6th. COVID bubble season.", champion: false },
          { year: 2021, event: "4th title. Beat KKR in final. Faf & Gaikwad shone.", champion: true },
          { year: 2022, event: "Mega auction. New squad. Jadeja leads briefly.", champion: false },
          { year: 2023, event: "5th title — drama vs GT. Dhoni final-over magic.", champion: true },
          { year: 2024, event: "Runners-Up. KKR wins in Ahmedabad. Gaikwad leads.", champion: false },
          { year: 2025, event: "Mega auction. Rebuilding with mix of youth.", champion: false },
          { year: 2026, event: "IPL 2026 — The Hunt For Six. Season ongoing.", champion: false },
        ].map((item, i) => (
          <div key={i} className={`flex-none w-[240px] relative px-6 group ${item.champion ? 'is-champion' : ''}`}>
            <div className={`absolute top-6 left-0 right-0 h-0.5 ${item.champion ? 'bg-csk-yellow/50' : 'bg-csk-yellow/15'}`}></div>
            <div className={`w-3 h-3 rounded-full relative z-[2] mb-5 transition-transform group-hover:scale-150 ${item.champion ? 'bg-csk-yellow w-4 h-4 shadow-[0_0_16px_rgba(253,185,19,0.6)]' : 'bg-csk-muted'}`}></div>
            {item.champion && <div className="text-2xl mb-2">🏆</div>}
            <div className={`font-heading font-black text-[48px] leading-none mb-2 transition-colors ${item.champion ? 'text-csk-yellow' : 'text-csk-bg3 group-hover:text-csk-muted'}`}>
              {item.year}
            </div>
            <div className={`text-[13px] font-medium leading-[1.6] ${item.champion ? 'text-csk-text' : 'text-csk-muted'}`}>
              {item.event}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Fixtures = () => (
  <section id="fixtures" className="section-pad bg-csk-bg2">
    <div className="max-w-7xl mx-auto px-6">
      <div className="section-tag">Schedule</div>
      <h2 className="section-title mb-12">2026 <span className="text-csk-yellow">Fixtures</span></h2>
      <div className="fixtures-list mt-12">
        {[
          { opponent: "RR", date: "MAR 23", time: "7:30 PM", venue: "Sawai Mansingh Stadium", status: "WON" },
          { opponent: "PBKS", date: "APR 03", time: "3:30 PM", venue: "M.A. Chidambaram Stadium", status: "LOST" },
          { opponent: "RCB", date: "APR 05", time: "7:30 PM", venue: "M. Chinnaswamy Stadium", status: "LOST" },
          { opponent: "KKR", date: "APR 14", time: "7:30 PM", venue: "M.A. Chidambaram Stadium", status: "UPCOMING" },
          { opponent: "DC", date: "APR 19", time: "3:30 PM", venue: "M.A. Chidambaram Stadium", status: "UPCOMING" },
        ].map((match, i) => (
          <div key={i} className="fixture-row reveal">
            <div className="fixture-team">
              <div className="team-badge">CSK</div>
              <div className="fixture-name">Chennai Super Kings</div>
            </div>
            <div className="fixture-vs">VS</div>
            <div className={`fixture-team ${['RR', 'PBKS', 'KKR'].includes(match.opponent) ? 'right' : ''}`}>
              <div className="team-badge blue">{match.opponent}</div>
              <div className="fixture-name">
                {match.opponent === 'RR' ? 'Rajasthan Royals' : 
                 match.opponent === 'PBKS' ? 'Punjab Kings' : 
                 match.opponent === 'RCB' ? 'Royal Challengers' : 
                 match.opponent === 'KKR' ? 'Kolkata Knight Riders' : 'Delhi Capitals'}
              </div>
            </div>
            <div className="fixture-meta">
              <span className="fixture-date">{match.date} · {match.time}</span>
              <span className="fixture-venue">{match.venue}</span>
              <span className={`fixture-badge ${match.status === 'WON' ? 'badge-win' : match.status === 'LOST' ? 'badge-loss' : 'badge-upcoming'}`}>
                {match.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ChampionshipTitles = () => (
  <section id="titles" className="section-pad bg-csk-bg">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <div className="section-tag mx-auto">Hall of Gold</div>
      <h2 className="section-title mb-16">Five <span className="text-csk-yellow">Crowns</span></h2>
      <div className="champ-grid">
        {[
          { year: 2010, edition: "3rd Edition", result: "vs MI — Won by 22 runs" },
          { year: 2011, edition: "4th Edition", result: "CLT20 Champions" },
          { year: 2018, edition: "11th Edition", result: "vs SRH — Watson 117*" },
          { year: 2021, edition: "14th Edition", result: "vs KKR — 27 runs" },
          { year: 2023, edition: "16th Edition", result: "vs GT — Superover" },
        ].map((champ, i) => (
          <div key={i} className="champ-block">
            <div className="champ-trophy">🏆</div>
            <div className="champ-year">{champ.year}</div>
            <div className="champ-edition">{champ.edition}</div>
            <div className="champ-score">{champ.result}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FanZone = () => (
  <section id="fanzone" className="section-pad bg-csk-bg2">
    <div className="max-w-7xl mx-auto px-6">
      <div className="section-tag">Fan Zone</div>
      <h2 className="section-title mb-12">Voices Of <span className="text-csk-yellow">The Den</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {[
          { quote: "CSK is not just a team, it's an emotion for every Chennaite. The yellow jersey is our pride.", author: "Suresh Kumar", role: "Fan since 2008" },
          { quote: "Watching Dhoni finish a game at Chepauk is a spiritual experience. Nothing beats that roar.", author: "Ananya Iyer", role: "Super Fan" },
          { quote: "The consistency of this franchise is unmatched. We don't just win, we dominate with grace.", author: "Vikram Seth", role: "Season Ticket Holder" },
        ].map((item, i) => (
          <div key={i} className="bg-csk-bg3 p-10 border border-csk-yellow/5 relative group hover:border-csk-yellow/20 transition-all">
            <div className="text-5xl text-csk-yellow/20 font-serif absolute top-6 left-6">"</div>
            <p className="text-csk-text text-[15px] leading-[1.8] italic mb-8 relative z-[2] font-light">
              {item.quote}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-csk-yellow/10 rounded-full flex items-center justify-center font-heading font-black text-csk-yellow text-sm">
                {item.author[0]}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">{item.author}</span>
                <span className="text-[10px] text-csk-muted tracking-[1px] uppercase">{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-csk-bg border-t border-csk-yellow/10 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="lg:col-span-1">
          <img 
            src="https://upload.wikimedia.org/wikipedia/en/2/2b/Chennai_Super_Kings_Logo.svg" 
            className="h-20 w-auto mb-8 drop-shadow-[0_0_12px_rgba(253,185,19,0.3)]" 
            alt="CSK Logo"
            referrerPolicy="no-referrer"
          />
          <p className="text-csk-muted text-sm leading-[1.8] font-light">
            The official digital home of the Chennai Super Kings. Roaring since 2008.
            Five-time IPL Champions and the pride of Tamil Nadu.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-black text-xl text-white mb-8 tracking-[1px] uppercase">Quick Links</h4>
          <ul className="flex flex-col gap-4 list-none">
            {['Legacy', 'Squad', 'Fixtures', 'Titles', 'Fan Zone'].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-csk-muted text-sm hover:text-csk-yellow transition-colors font-light">{link}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-black text-xl text-white mb-8 tracking-[1px] uppercase">Contact</h4>
          <ul className="flex flex-col gap-4 list-none">
            <li className="text-csk-muted text-sm font-light">M. A. Chidambaram Stadium</li>
            <li className="text-csk-muted text-sm font-light">Chepauk, Chennai - 600005</li>
            <li className="text-csk-muted text-sm font-light">support@chennaisuperkings.com</li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-black text-xl text-white mb-8 tracking-[1px] uppercase">Follow The Pride</h4>
          <div className="flex gap-4">
            {['Instagram', 'Twitter', 'Facebook', 'YouTube'].map(social => (
              <a key={social} href="#" className="w-10 h-10 bg-csk-bg3 border border-csk-yellow/10 flex items-center justify-center text-csk-yellow hover:bg-csk-yellow hover:text-black transition-all">
                <span className="text-[10px] font-bold uppercase">{social[0]}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="pt-10 border-t border-csk-yellow/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-[11px] text-csk-muted font-medium tracking-[1px] uppercase">
          © 2026 Chennai Super Kings Cricket Ltd. All Rights Reserved.
        </div>
        <div className="flex gap-8">
          <a href="#" className="text-[11px] text-csk-muted hover:text-csk-yellow transition-colors uppercase tracking-[1px]">Privacy Policy</a>
          <a href="#" className="text-[11px] text-csk-muted hover:text-csk-yellow transition-colors uppercase tracking-[1px]">Terms of Use</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="relative">
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        <MarqueeStrip />
        <ScoreTicker />
        <LegacySection />
        <SquadGrid />
        <PlayerShowcase />
        <Timeline />
        <Fixtures />
        <ChampionshipTitles />
        <FanZone />
      </main>

      <Footer />

      {/* Global Scanline Overlay handled in CSS */}
    </div>
  );
}

