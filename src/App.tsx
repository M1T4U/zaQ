import { motion, AnimatePresence } from "motion/react";
import { 
  Rocket, 
  Gamepad2, 
  Layers, 
  Cpu, 
  MessageSquare, 
  Globe, 
  ShieldCheck, 
  Mail, 
  Github, 
  Terminal, 
  Radio, 
  Sliders, 
  Coins,
  ChevronRight,
  Database,
  Activity,
  Maximize2,
  X,
  Gauge
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

// Modern double-struck X Logo component
const XLogo = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// Interactive Glitter effect for high-tech holographic shimmer on hover
const GlitterName = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; size: number; color: string }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const sparkleIdCounter = useRef(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Throttle spawn rate so it sparkles gracefully
    if (Math.random() < 0.45) {
      const colors = ["#00ffff", "#00ffcc", "#10b981", "#34d399", "#22d3ee", "#e0f2fe", "#a7f3d0", "#ffffff"];
      const newSparkle = {
        id: sparkleIdCounter.current++,
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 12,
        size: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
      setSparkles((prev) => [...prev.slice(-25), newSparkle]); // Max 25 sparkles to be lightweight
    }
  };

  return (
    <div 
      ref={containerRef} 
      className={`relative inline-block cursor-pointer select-none ${className || ""}`}
      onMouseMove={handleMouseMove}
    >
      <span className="relative z-10">{children}</span>
      <AnimatePresence>
        {sparkles.map((s) => (
          <motion.span
            key={s.id}
            initial={{ scale: 0, opacity: 1, y: s.y, x: s.x }}
            animate={{ 
              scale: [0, 1.4, 0.6, 0], 
              opacity: [1, 0.9, 0],
              y: s.y - 35 - Math.random() * 25,
              x: s.x + (Math.random() - 0.5) * 30
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: s.size,
              height: s.size,
              backgroundColor: s.color,
              borderRadius: "50%",
              boxShadow: `0 0 ${s.size * 2.5}px ${s.color}`,
              pointerEvents: "none",
              zIndex: 5
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

// Real-time typewriter simulator with dynamic tag highlighting that types once & hides the cursor upon completion
const TypewriterText = () => {
  const fullText = `Cactus Zac
<Merging Crypto × Gaming × AI × Creator Engineering/>Building sovereign protocols for the Quantum Frontier — where creators own their brand, their audience, their AI, and their upside.I help turn pixels into persistent economies, code into culture, and communities into self-owned empires. From the desert spikes the future: raw, unstoppable, and built for creators who want full control.If you're done renting your growth and ready to own your frontier — let’s build. AI-native. Creator-owned. Sovereign by design.`;
  const [displayed, setDisplayed] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayed(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        setIsDone(true);
        setCursor(false); // Stop cursor blinking cycle when done
      }
    }, 15);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isDone) return;
    const cursorTimer = setInterval(() => {
      setCursor((prev) => !prev);
    }, 450);
    return () => clearInterval(cursorTimer);
  }, [isDone]);

  const highlightStart = displayed.indexOf("<Merging");
  const highlightEnd = displayed.indexOf("/>") !== -1 ? displayed.indexOf("/>") + 2 : -1;

  if (highlightStart !== -1) {
    const part1 = displayed.substring(0, highlightStart);
    let highlight = "";
    let part2 = "";

    if (highlightEnd !== -1) {
      highlight = displayed.substring(highlightStart, highlightEnd);
      part2 = displayed.substring(highlightEnd);
    } else {
      highlight = displayed.substring(highlightStart);
    }

    return (
      <span className="font-mono whitespace-pre-wrap">
        {part1}
        <span className="text-[#00ffcc] font-black tracking-wider drop-shadow-[0_0_8px_rgba(0,255,204,0.45)]">
          {highlight}
        </span>
        {part2}
        {cursor && !isDone && <span className="text-cyan-400 font-bold ml-0.5">|</span>}
      </span>
    );
  }

  return (
    <span className="font-mono whitespace-pre-wrap">
      {displayed}
      {cursor && !isDone && <span className="text-cyan-400 font-bold ml-0.5">|</span>}
    </span>
  );
};

// Particle Node background with highly aesthetic quantum sweet colors (cobalt blue, green, and vibrant yellow) with mouse tracking
const NodeBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; vx: number; vy: number; radius: number; color: string }[] = [];
    const particleCount = 75; // slightly more nodes for visual density
    const connectionDistance = 115;
    const mouseConnectionDistance = 160;

    const colors = [
      "rgba(6, 182, 212, 0.85)",    // Sweet cyber blue (dominant)
      "rgba(0, 255, 204, 0.85)",    // Mint green (dominant)
      "rgba(20, 184, 166, 0.85)",   // Cyber teal (dominant)
      "rgba(253, 224, 71, 0.85)",   // Vibrant yellow accent (visible highlight)
      "rgba(52, 211, 153, 0.85)"    // Fresh emerald/green (dominant)
    ];

    const init = () => {
      if (!canvas) return;
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: Math.random() * 2.5 + 1, // slightly sweeter nodes
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    
    resize();

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            const alpha = 0.18 * (1 - distance / connectionDistance);
            // Alternate connection colors: dominant cool cyan and mint green, blended with a vibrant yellow accent
            if (i % 6 === 0) {
              ctx.strokeStyle = `rgba(253, 224, 71, ${alpha * 0.9})`; // Cyber yellow futuristic laser link
            } else if (i % 2 === 0) {
              ctx.strokeStyle = `rgba(0, 255, 204, ${alpha})`; // Electric mint green
            } else {
              ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`; // Cool cyber-blue
            }
            ctx.lineWidth = 0.75;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }

        // Connect to mouse if active inside tracking distance
        if (mouse.active) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouseConnectionDistance) {
            ctx.beginPath();
            const alpha = 0.35 * (1 - distance / mouseConnectionDistance);
            
            // Alternating mouse trace: dominant mint-green/cyan mixed with slight yellow highlights
            if (i % 4 === 0) {
              ctx.strokeStyle = `rgba(253, 224, 71, ${alpha})`; // Vibrant neon-yellow pointer link
            } else {
              ctx.strokeStyle = `rgba(0, 255, 204, ${alpha})`; // Dominant cyber mint-green cursor link
            }
            
            ctx.lineWidth = 0.9;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();

            // Pull slightly
            particles[i].vx += dx * -0.000045;
            particles[i].vy += dy * -0.000045;
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        ctx.fill();

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce boundaries
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none -z-10" />;
};

// Navbar - Centered layout with zaQ brand and Follow Button (no connect wallet button)
const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-panel rounded-full px-6 py-2 border-cyan-500/10 bg-black/75 animate-fade-in">
        <motion.div 
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-[#00ffcc] via-cyan-400 to-yellow-400 flex items-center justify-center shadow-[0_0_15px_rgba(0,255,204,0.35)]">
            <Rocket className="text-black w-4 h-4" />
          </div>
          <GlitterName>
            <span className="font-tesla font-black tracking-tighter text-lg text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400 hover:brightness-125 transition-all">zaQ</span>
          </GlitterName>
        </motion.div>

        <motion.a
          href="https://x.com/zacXFreeze"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-950/40 text-[#00ffcc] hover:text-white hover:border-yellow-400/50 hover:bg-yellow-950/20 text-xs font-tesla font-black transition-all hover:shadow-[0_0_15px_rgba(253,224,71,0.35)]"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <XLogo className="w-3.5 h-3.5" />
          <span>Follow @zacXFreeze</span>
        </motion.a>
      </div>
    </nav>
  );
};

// Hero - Clean, focused Mars commands architecture
const Hero = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Mars Landscape Image */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&q=80&w=2000" 
          alt="Mars Landscape"
          className="w-full h-full object-cover opacity-15 grayscale brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020607] via-transparent to-[#020607]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-3 py-1 mb-6 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-[10px] font-bold uppercase tracking-[0.2em] font-tesla animate-pulse">
            QUANTUM CREATOR CORE // CODES & PROTOCOLS // SECURE ACTIVE
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-8 font-tesla flex flex-col items-center justify-center gap-1">
            <GlitterName>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400 drop-shadow-[0_0_35px_rgba(0,255,204,0.6)] text-6xl md:text-9xl animate-pulse font-extrabold tracking-tight block cursor-pointer">
                zaQ
              </span>
            </GlitterName>
            <GlitterName>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-300 drop-shadow-[0_0_20px_rgba(0,255,204,0.5)] text-3xl md:text-6xl tracking-tight block uppercase">
                CACTUS ZAC COMMAND CENTER
              </span>
            </GlitterName>
            <GlitterName>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-yellow-400/80 drop-shadow-[0_0_15px_rgba(253,224,71,0.35)] text-xs md:text-sm font-mono tracking-[0.3em] uppercase block">
                zacXFreeze Command Center
              </span>
            </GlitterName>
          </h1>
          <div className="max-w-3xl mx-auto text-base md:text-lg mb-12 leading-relaxed text-zinc-300 font-web3 tracking-wide normal-case min-h-[50px]">
            <TypewriterText />
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <motion.a
            href="#expertise"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400 text-black font-bold uppercase tracking-widest hover:shadow-[0_0_35px_rgba(253,224,71,0.55)] transition-all font-tesla text-xs"
          >
            Launch Expedition
          </motion.a>
          <motion.a
            href="#visuals"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl border border-cyan-500/30 hover:border-yellow-400/50 hover:bg-yellow-500/10 hover:text-yellow-300 transition-all font-bold uppercase tracking-widest font-tesla text-xs text-cyan-400"
          >
            Access Vault
          </motion.a>
        </div>
      </div>
    </section>
  );
};

// 𝕏 Monetization & Telemetry Node
const XMonetizationNode = () => {
  const [impressionsMultiplier, setImpressionsMultiplier] = useState(4.5); // millions
  const rpmRate = 18.42;
  const estimatedPayout = (impressionsMultiplier * rpmRate).toFixed(2);
  const [activeStrategyTab, setActiveStrategyTab] = useState("protocols");
  const [selectedEduItem, setSelectedEduItem] = useState("type");

  return (
    <section id="monetization" className="py-24 px-4 md:px-6 relative bg-gradient-to-b from-[#020607] via-[#02131b] to-[#020607] border-y border-cyan-500/15 overflow-hidden">
      {/* High-tech tactical grid & subtle quantum laser line accent across the top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] flex">
        <div className="flex-1 bg-cyan-400 shadow-[0_0_15px_#00ffff]"></div>
        <div className="flex-1 bg-emerald-400 shadow-[0_0_15px_#10b981]"></div>
        <div className="flex-1 bg-yellow-400 shadow-[0_0_15px_#facc15]"></div>
        <div className="flex-1 bg-[#00ffcc] shadow-[0_0_15px_#00ffcc]"></div>
        <div className="flex-1 bg-cyan-500 shadow-[0_0_15px_#00ffff]"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Quantum Unified Protocol / Command Title Section */}
        <div className="text-center mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-60">
            <span className="text-[9px] font-mono text-cyan-400">❖</span>
            <span className="text-[9px] font-mono text-cyan-400">❖</span>
            <span className="text-[9px] font-mono text-[#00ffcc] font-black">❖ CORE QUANTUM PROTOCOL ❖</span>
            <span className="text-[9px] font-mono text-cyan-400">❖</span>
            <span className="text-[9px] font-mono text-cyan-400">❖</span>
          </div>

          <span className="text-[10px] font-mono text-[#00ffcc] tracking-[0.3em] uppercase font-bold bg-[#041221] px-4 py-1.5 rounded-full border border-cyan-500/30 shadow-[0_0_15px_rgba(0,255,204,0.15)] inline-block">
            REWARDS SYNAPSE // CLASSIFIED QUANTUM SECURE
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-5 mb-4 font-tesla uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400 drop-shadow-[0_0_20px_rgba(253,224,71,0.25)]">
            Quantum Creator Hub
          </h2>
          <p className="max-w-xl mx-auto text-zinc-300 text-xs md:text-sm font-sans tracking-wide leading-relaxed">
            Real-time algorithmic premium allocations and ads distribution rules set by the 𝕏 Command. Built for sovereign accounts aligning with incoming monetization vectors.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Telemetry Panel with Slider */}
          <div className="lg:col-span-2 bg-[#020d18]/95 border border-cyan-500/25 p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between shadow-[0_0_40px_rgba(0,255,204,0.12)]">
            {/* Background cybernetic grid lines */}
            <div className="absolute inset-0 grid-pattern pointer-events-none opacity-20" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6 border-b border-cyan-500/10 pb-5">
                <div>
                  <span className="text-[9px] font-mono text-[#00ffcc] uppercase tracking-widest block">SECURE TELEMETRY ENGINE</span>
                  <h3 className="text-xl font-tesla font-bold text-white tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-[#00ffcc] inline-block"></span>
                    QUANTUM ADS VELOCITY CALCULATOR
                  </h3>
                </div>
                <div className="flex items-center gap-2 bg-cyan-950/40 px-3 py-1 rounded border border-cyan-500/30 animate-pulse">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00ffcc]" />
                  <span className="text-[8px] font-mono text-cyan-300 uppercase font-black">SYNCED STATUS</span>
                </div>
              </div>

              {/* Adjuster slider */}
              <div className="mb-8 p-6 bg-cyan-950/20 border border-cyan-500/20 rounded-2xl relative">
                <div className="absolute top-2 right-3 text-[7px] font-mono text-white/30">MODULE: 𝕏-REV-V1</div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                    <span className="text-cyan-400 font-bold">»</span> Simulate Monthly Impressions Velocity:
                  </span>
                  <span className="text-sm font-tesla font-black text-[#00ffcc] tracking-wider">
                    {impressionsMultiplier.toFixed(1)}M IMPRESSIONS
                  </span>
                </div>
                <input 
                  type="range" 
                  min="1.0" 
                  max="15.0" 
                  step="0.5" 
                  value={impressionsMultiplier} 
                  onChange={(e) => setImpressionsMultiplier(parseFloat(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#00ffcc] hover:accent-cyan-400 transition-all"
                />
                <div className="flex justify-between text-[8px] font-mono text-zinc-500 mt-2">
                  <span className="text-cyan-400">1.0M IMPRESSIONS (ENTRY)</span>
                  <span className="text-emerald-400">15.0M IMPRESSIONS (MAX ELITE)</span>
                </div>
              </div>

              {/* Calculated earnings visual indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
                <div className="p-4 bg-black/40 border border-cyan-400/20 rounded-2xl text-center relative hover:scale-[1.02] transition-transform">
                  <div className="absolute top-1 left-2 text-[6px] font-mono text-white/40">QUANTUM ALLOCATION</div>
                  <span className="text-[8px] font-mono text-zinc-400 block mb-1">ESTIMATED PAYOUT</span>
                  <span className="text-2xl font-tesla font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00ffcc] via-cyan-400 to-yellow-400">${estimatedPayout}</span>
                </div>
                <div className="p-4 bg-black/40 border border-cyan-400/20 rounded-2xl text-center relative hover:scale-[1.02] transition-transform">
                  <div className="absolute top-1 left-2 text-[6px] font-mono text-white/40">CALIBRATED RPM</div>
                  <span className="text-[8px] font-mono text-zinc-400 block mb-1">RPM RATIO INDEX</span>
                  <span className="text-2xl font-tesla font-black text-white">${rpmRate.toFixed(2)}</span>
                </div>
                <div className="p-4 bg-black/40 border border-cyan-400/20 rounded-2xl text-center relative hover:scale-[1.02] transition-transform">
                  <div className="absolute top-1 left-2 text-[6px] font-mono text-white/40">DISTRIBUTION</div>
                  <span className="text-[8px] font-mono text-zinc-400 block mb-1">SECURE SETTLEMENT</span>
                  <span className="text-xs font-mono text-[#00ffcc] block mt-2 font-bold uppercase tracking-widest">SOL / EVM BRIDGE ✓</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-cyan-500/15 flex flex-col sm:flex-row justify-between items-center gap-3">
              <p className="text-[9px] font-mono text-zinc-400">
                * Sovereign node allocation validated on-chain. Ad rewards adapt automatically to premium impressions engagement density.
              </p>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-[#00ffcc] rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-[#00ffcc] rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
              </div>
            </div>
          </div>

          {/* Secure Creator Identity Node / Creator Hub Education */}
          <div className="bg-[#020d18]/95 border border-cyan-500/25 p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between shadow-[0_0_40px_rgba(0,255,204,0.12)] gap-6">
            <div className="absolute inset-0 grid-pattern pointer-events-none opacity-20" />
            
            <div className="relative z-10 w-full">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00ffcc] animate-ping" />
                  <span className="text-[9px] font-mono text-zinc-300 uppercase font-bold tracking-widest">CREATOR VERIFIED PROTOCOL</span>
                </div>
                <XLogo className="text-cyan-400 w-4 h-4 shadow-sm" />
              </div>

              {/* Interactive Key Indicators List */}
              <div className="space-y-2 font-mono text-[11px] mb-5">
                <button 
                  onClick={() => setSelectedEduItem("type")}
                  className={`w-full text-left flex justify-between items-center p-2.5 rounded-lg border transition-all ${selectedEduItem === "type" ? "bg-cyan-500/10 border-cyan-455 text-white shadow-[0_0_15px_rgba(0,255,204,0.15)]" : "bg-black/20 border-white/[0.04] text-zinc-400 hover:border-cyan-500/30 hover:bg-cyan-950/20"}`}
                >
                  <span>CREATOR TYPE</span>
                  <span className={`font-bold transition-all ${selectedEduItem === "type" ? "text-cyan-300" : "text-zinc-350"}`}>𝕏 Premium Elite ⓘ</span>
                </button>
                <button 
                  onClick={() => setSelectedEduItem("monetization")}
                  className={`w-full text-left flex justify-between items-center p-2.5 rounded-lg border transition-all ${selectedEduItem === "monetization" ? "bg-cyan-500/10 border-cyan-455 text-white shadow-[0_0_15px_rgba(0,255,204,0.15)]" : "bg-black/20 border-white/[0.04] text-zinc-400 hover:border-cyan-500/30 hover:bg-cyan-950/20"}`}
                >
                  <span>MONETIZATION</span>
                  <span className={`font-bold transition-all ${selectedEduItem === "monetization" ? "text-[#00ffcc]" : "text-zinc-350"}`}>Active Status ⓘ</span>
                </button>
                <button 
                  onClick={() => setSelectedEduItem("credential")}
                  className={`w-full text-left flex justify-between items-center p-2.5 rounded-lg border transition-all ${selectedEduItem === "credential" ? "bg-cyan-500/10 border-cyan-455 text-white shadow-[0_0_15px_rgba(0,255,204,0.15)]" : "bg-black/20 border-white/[0.04] text-zinc-400 hover:border-cyan-500/30 hover:bg-cyan-950/20"}`}
                >
                  <span>CREATOR CREDENTIAL</span>
                  <span className={`font-bold transition-all ${selectedEduItem === "credential" ? "text-[#00ffcc]" : "text-zinc-355"}`}>SECURE_CREATOR_NODE ⓘ</span>
                </button>
                <button 
                  onClick={() => setSelectedEduItem("rpm")}
                  className={`w-full text-left flex justify-between items-center p-2.5 rounded-lg border transition-all ${selectedEduItem === "rpm" ? "bg-cyan-500/10 border-cyan-455 text-white shadow-[0_0_15px_rgba(0,255,204,0.15)]" : "bg-black/20 border-white/[0.04] text-zinc-400 hover:border-cyan-500/30 hover:bg-cyan-950/20"}`}
                >
                  <span>RPM MULTIPLIER</span>
                  <span className={`font-bold transition-all ${selectedEduItem === "rpm" ? "text-[#00ffcc]" : "text-zinc-350"}`}>1.82x Boost ⓘ</span>
                </button>
                <button 
                  onClick={() => setSelectedEduItem("epoch")}
                  className={`w-full text-left flex justify-between items-center p-2.5 rounded-lg border transition-all ${selectedEduItem === "epoch" ? "bg-cyan-500/10 border-cyan-455 text-white shadow-[0_0_15px_rgba(0,255,204,0.15)]" : "bg-black/20 border-white/[0.04] text-zinc-400 hover:border-cyan-500/30 hover:bg-cyan-950/20"}`}
                >
                  <span>EPOCH CALIBRATION</span>
                  <span className={`font-bold transition-all ${selectedEduItem === "epoch" ? "text-white" : "text-zinc-350"}`}>QUANTUM-GLOBAL UTC SYNC ⓘ</span>
                </button>
              </div>

              {/* Education Content Post Board */}
              <div className="bg-black/40 border border-cyan-500/20 rounded-2xl p-4 relative min-h-[240px] flex flex-col justify-between">
                <div className="absolute top-2 right-3 text-[7px] font-mono text-cyan-400/40 tracking-widest uppercase">PINNED POST // CREATOR HUB GUIDE</div>
                
                <div>
                  {/* User profile layout */}
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#00ffcc] to-cyan-400 flex items-center justify-center font-tesla font-bold text-xs text-black shadow-inner">
                      CZ
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-zinc-100 font-sans">Cactus Zac</span>
                        <span className="text-[#00ffcc] text-xs">✓</span>
                        <span className="text-[9px] font-mono text-zinc-500">@zacXFreeze</span>
                      </div>
                      <div className="text-[8px] font-mono text-[#00ffcc]/80">Creator Monetization Educator</div>
                    </div>
                  </div>

                  {/* Dynamic Post Copy */}
                  <div className="text-xs text-zinc-200 space-y-2.5 font-sans leading-relaxed">
                    {selectedEduItem === "type" && (
                      <>
                        <p className="font-bold text-[#00ffcc] border-b border-cyan-500/10 pb-1 font-mono tracking-wide">❖ CREATOR TYPE: 𝕏 Premium Elite</p>
                        <p>
                          The supreme standard of platform distribution. Moving up to Premium Elite isn't just a label on 𝕏—it is your master key to the global algorithmic reach engine.
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-zinc-300 text-[11px] pl-1">
                          <li><strong>Algorithmic priority:</strong> Elevates reply priority to maximize first-level human views from verified subscribers.</li>
                          <li><strong>Distribution multiplier:</strong> Unlocks deep feed propagation, organic search highlights, and rich long-form media.</li>
                        </ul>
                      </>
                    )}
                    {selectedEduItem === "monetization" && (
                      <>
                        <p className="font-bold text-[#00ffcc] border-b border-cyan-500/10 pb-1 font-mono tracking-wide">❖ MONETIZATION: Active Status</p>
                        <p>
                          The dynamic status showing payout eligibility in 2026. Monetization is a live contract backed by human content validation.
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-zinc-300 text-[11px] pl-1">
                          <li><strong>Ad Revenue Share:</strong> Direct, on-going distribution of ad impressions displayed inside your thread scrolls.</li>
                          <li><strong>Continuous Evaluation:</strong> Keep your metrics clean of automated bot traps to protect active payout eligibility.</li>
                        </ul>
                      </>
                    )}
                    {selectedEduItem === "credential" && (
                      <>
                        <p className="font-bold text-[#00ffcc] border-b border-cyan-500/10 pb-1 font-mono tracking-wide">❖ CREATOR CREDENTIAL: SECURE_CREATOR_NODE</p>
                        <p>
                          Proving identity integrity at the protocol layer. SECURE_CREATOR_NODE means your profile is verified, trusted, and fortified.
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-zinc-300 text-[11px] pl-1">
                          <li><strong>High Trust Signaling:</strong> Establishes complete resistance to malicious mass reporting or false suspension flags.</li>
                          <li><strong>Amplified Propagation:</strong> The system favors secure nodes, feeding replies with maximum distribution weight.</li>
                        </ul>
                      </>
                    )}
                    {selectedEduItem === "rpm" && (
                      <>
                        <p className="font-bold text-[#00ffcc] border-b border-cyan-500/10 pb-1 font-mono tracking-wide">❖ RPM MULTIPLIER: 1.82x Boost</p>
                        <p>
                          Maximizing Revenue Per Mille (RPM) is the true path to consistent digital creator sovereignty.
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-zinc-300 text-[11px] pl-1">
                          <li><strong>High Yield Scaling:</strong> Elevates payout weights by 1.82x per verified page impression compared to unboosted tiers.</li>
                          <li><strong>Value Density:</strong> Rewards high-fidelity engagement blocks in elite verticals such as Web3, gaming, and creator tech.</li>
                        </ul>
                      </>
                    )}
                    {selectedEduItem === "epoch" && (
                      <>
                        <p className="font-bold text-[#00ffcc] border-b border-cyan-500/10 pb-1 font-mono tracking-wide">❖ EPOCH CALIBRATION: GLOBAL UTC SYNC</p>
                        <p>
                          Real-time global synchronization of ad sharing records. Zero settlement delays, aligned with smart payment windows.
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-zinc-300 text-[11px] pl-1">
                          <li><strong>Consistent Settlements:</strong> Payout epochs compile systematically to ensure smooth and secure asset cashouts.</li>
                          <li><strong>Sovereign Audits:</strong> Integrates transparent validator telemetry to guarantee precise ad-impression verification.</li>
                        </ul>
                      </>
                    )}
                  </div>
                </div>

                <div className="text-[9px] font-mono text-[#00ffcc] mt-2 flex justify-between items-center bg-cyan-950/20 p-1.5 rounded border border-cyan-500/20">
                  <span>💡 Pro Tip: Select another parameter above to inspect its mechanics</span>
                  <span className="font-bold">✓ Active</span>
                </div>
              </div>
            </div>

            {/* Sparkline trend overlay */}
            <div className="relative z-10 mt-2 pt-4 border-t border-cyan-500/15">
              <span className="text-[8px] font-mono text-zinc-400 block mb-2 uppercase tracking-widest">IMPRESSIONS VELOCITY CHART</span>
              <div className="h-10 w-full flex items-end">
                <svg className="w-full h-full text-[#00ffcc]" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path 
                    d="M0 15 Q 15 5, 30 14 T 60 4 T 90 12 L 100 3 L 100 20 L 0 20 Z" 
                    fill="rgba(0, 255, 204, 0.05)" 
                    stroke="currentColor" 
                    strokeWidth="1.5"
                  />
                  <circle cx="100" cy="3" r="2.5" fill="#00ffcc" className="animate-pulse" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Future Alignment Protocols Block - Quantum layout */}
        <div className="mt-8 bg-[#020d18]/95 border border-cyan-500/25 rounded-3xl p-8 relative overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
          {/* Subtle Quantum Digital Accent Ribbon inside the card */}
          <div className="absolute top-0 left-0 right-0 h-1 flex">
            <div className="flex-1 bg-cyan-500"></div>
            <div className="flex-1 bg-teal-400"></div>
            <div className="flex-1 bg-emerald-400"></div>
          </div>
          
          <div className="absolute top-2 right-4 text-[7px] font-mono text-cyan-400/40">QUANTUM_QSM_COMPLIANCE_OFFICE // INTERACTIVE_ALGORITHM_GUIDE</div>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-cyan-500/10 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs bg-cyan-950/80 text-[#00ffcc] border border-cyan-500/30 px-2.5 py-0.5 rounded font-mono font-bold tracking-widest">
                  ★ ALGORITHMIC COMPLIANCE ★
                </span>
                <span className="text-[9px] font-mono text-zinc-400">CLASSIFCATION: PUBLIC EDUCATION</span>
              </div>
              <h3 className="text-2xl font-tesla font-bold tracking-wider text-white">𝕏 MONETIZATION PROTOCOL & FUTURIST DIRECTIVE</h3>
              <p className="text-xs text-zinc-300 mt-1 max-w-3xl leading-relaxed">
                Understand the core mechanics of the 𝕏 revenue algorithm. Learn to align with official policies safely, optimize compliance benchmarks without risking account penalties, and maximize organic distribution legitimacy.
              </p>
            </div>
            
            {/* Strategy Selectors */}
            <div className="flex gap-2">
              <button 
                onClick={() => setActiveStrategyTab("protocols")} 
                className={`px-4 py-2 rounded-xl text-[10px] font-tesla uppercase tracking-widest transition-all ${activeStrategyTab === "protocols" ? "bg-[#00ffcc] text-black font-bold border border-cyan-300 shadow-[0_0_15px_rgba(0,255,204,0.3)]" : "bg-black/40 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/10"}`}
              >
                TOS & Account Rules
              </button>
              <button 
                onClick={() => setActiveStrategyTab("velocity")} 
                className={`px-4 py-2 rounded-xl text-[10px] font-tesla uppercase tracking-widest transition-all ${activeStrategyTab === "velocity" ? "bg-[#00ffcc] text-black font-bold border border-cyan-300 shadow-[0_0_15px_rgba(0,255,204,0.3)]" : "bg-black/40 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/10"}`}
              >
                Weighting & Spam Blocks
              </button>
            </div>
          </div>

          {activeStrategyTab === "protocols" ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 bg-black/40 border border-cyan-500/10 rounded-2xl hover:border-cyan-500/25 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-cyan-950 flex items-center justify-center text-[10px] font-mono font-bold text-cyan-400 border border-cyan-500/30">01</div>
                    <h4 className="text-white font-tesla text-sm font-bold uppercase tracking-wider">The Verification Gate</h4>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    <strong>𝕏 Premium Mandate:</strong> Only verified subscribers with an active checkmark (Premium or Premium+) are eligible for ad revenue sharing. Non-verified impressions don't feed payout calculation pools.
                  </p>
                </div>
                
                <div className="p-5 bg-black/40 border border-cyan-500/10 rounded-2xl hover:border-cyan-500/25 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-cyan-950 flex items-center justify-center text-[10px] font-mono font-bold text-cyan-400 border border-cyan-500/30">02</div>
                    <h4 className="text-white font-tesla text-sm font-bold uppercase tracking-wider">The 5M Impressions Rule</h4>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    <strong>90-Day Rolling Threshold:</strong> Accounts must maintain a minimum of 5,000,000 organic impressions across all posts within a rolling 90-day window. Authentic, direct engagement is the recommended path.
                  </p>
                </div>

                <div className="p-5 bg-black/40 border border-cyan-500/10 rounded-2xl hover:border-cyan-500/25 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-cyan-950 flex items-center justify-center text-[10px] font-mono font-bold text-cyan-400 border border-cyan-500/30">03</div>
                    <h4 className="text-white font-tesla text-sm font-bold uppercase tracking-wider">Follower Base Integrity</h4>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    <strong>500+ Active Followers:</strong> Absolute minimum required baseline follow count. Artificially inflating follow statistics through bots is easily captured by trust sweeps and flags profiles.
                  </p>
                </div>
              </div>

              {/* Diplomatic Compliance Alert Bar */}
              <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/35 flex items-center gap-3">
                <div className="text-cyan-400 font-bold font-mono text-xs leading-none">⚠ ALERT:</div>
                <p className="text-[11px] text-cyan-200/90 font-mono leading-normal">
                  Attempting to "bridge" or bypass standard policies (e.g., buying fake impressions, renting profiles, or deploying robotic repeat-script bots) results in immediate, irreversible ad-revenue suspension and shadow restriction. Keep your metrics clean and organic.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-5 bg-[#031524]/80 border border-cyan-500/20 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="font-tesla text-sm font-black text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                    VERIFIED ENGAGEMENT MULTIPLIER (BLUE-CHECK AFFINITY)
                  </div>
                  <p className="text-xs text-zinc-400 font-sans max-w-3xl">
                    Ad sharing revenue is calculated from ads displayed inside thread responses viewable by <strong>other verified premium users</strong>. Simple unverified scrolled impressions hold no value. Spark genuine discussion and nested conversations among top verification tiers to climb reward index levels.
                  </p>
                </div>
                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/20 text-[9px] font-mono uppercase font-bold whitespace-nowrap">
                  Premium-Centric Pools
                </span>
              </div>

              <div className="p-5 bg-[#031524]/80 border border-cyan-500/20 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="font-tesla text-sm font-black text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#00ffcc] rounded-full animate-pulse"></span>
                    REPETITIVE FEED SPAM & DEGRADED REACH
                  </div>
                  <p className="text-xs text-zinc-400 font-sans max-w-3xl">
                    Copying and pasting identical, short, or generic responses (e.g. "Great!", "Absolute fire!", or same-meme spam boards) beneath high-volume channels triggers the algorithmic quality filter. This permanently downranks those responses into the "Show more replies" folder, causing impression collapse.
                  </p>
                </div>
                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/20 text-[9px] font-mono uppercase font-bold whitespace-nowrap">
                  Spam Filter Risk: High
                </span>
              </div>

              <div className="p-5 bg-[#031524]/80 border border-cyan-500/20 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="font-tesla text-sm font-black text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                    ANOMALOUS POD INTERACTIONS (ENGAGEMENT CIRCLES)
                  </div>
                  <p className="text-xs text-zinc-400 font-sans max-w-3xl">
                    Circulating links inside dedicated chat pods or boosting groups to coordinate rapid response exchanges creates severe topological data abnormalities. Verified neural sweeps detect this signature easily and disqualify that content from the main monetization multiplier matrix.
                  </p>
                </div>
                <span className="px-3 py-1 bg-cyan-550/10 text-cyan-300 rounded border border-cyan-500/20 text-[9px] font-mono uppercase font-bold whitespace-nowrap">
                  Organic Growth Path Only
                </span>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap justify-between items-center gap-4 text-[9px] font-mono text-zinc-500 pt-4 border-t border-cyan-500/15">
            <div className="flex flex-wrap gap-4">
              <span>DESIGNATION STATUS: ACTIVE_SUBSCRIBER</span>
              <span>•</span>
              <span>ALGORITHM CONFIGURATION: COMPLIANT ORGANIC ONLY</span>
              <span>•</span>
              <span>COMPLIANCE MODEL: QUANTUM COMPLIANT EDUCATION CORE</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#00ffcc] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#00ffcc] animate-ping"></span> SECURE QUANTUM MONITOR ACTIVE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Interface for visual images/niche popups
interface VisualItem {
  id: string;
  url: string;
  label: string;
  category: string;
  niche: "Gaming" | "Crypto" | "Infrastructure";
  logs: string[];
  metrics: { label: string; value: string }[];
}

// Visual Feed segment demonstrating the user's specific niches
const VisualFeed = () => {
  const [selectedItem, setSelectedItem] = useState<VisualItem | null>(null);

  const images: VisualItem[] = [
    {
      id: "vis-2",
      url: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=800",
      label: "LEDGER_INTEGRATION_SYNC",
      category: "Crypto Ledger Protocol",
      niche: "Crypto",
      logs: [
        "MEMPOOL BROADCAST COMPLETED",
        "GAS FEE SAVED: 124.9 Gwei",
        "ATOMIC CROSS-CHAIN BOUNDARY SECURED"
      ],
      metrics: [
        { label: "Confirmation Speed", value: "0.8 sec" },
        { label: "Hardware Block Hash", value: "0xec299...7ca4" },
        { label: "Multisig Integrity", value: "99.99%" }
      ]
    },
    {
      id: "vis-3",
      url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
      label: "NEURAL_LINK_V3",
      category: "Gaming Metaverse Real-Time",
      niche: "Gaming",
      logs: [
        "METAVERSE GAME ENGINE INBOUND",
        "GPU THREAD OPTIMIZED: 120 FPS",
        "DECENTRALIZED ENEMY AI CONFIGURED"
      ],
      metrics: [
        { label: "Asset Sync Depth", value: "95%" },
        { label: "Relay Latency", value: "15ms" },
        { label: "NPC Autonomy Level", value: "Grade Alpha" }
      ]
    },
    {
      id: "vis-4",
      url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      label: "ORBITAL_relay_9",
      category: "Quantum High-Priority Relays",
      niche: "Infrastructure",
      logs: [
        "ORBIT SYNChronicity: IN BOUND",
        "UPLINK LATENCY: 2.1s DELAY",
        "HARDWARE CORE TEMP: 18K (-255°C)"
      ],
      metrics: [
        { label: "Sub-Zero Cooling State", value: "Liquid Nitrogen" },
        { label: "Active Channels", value: "1482 Linked" },
        { label: "Solar Flare Redundancy", value: "3 Arrays" }
      ]
    }
  ];

  return (
    <section id="visuals" className="py-24 px-6 relative bg-zinc-950/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center md:text-left">
          <span className="text-[10px] font-mono text-cyan-400 tracking-[0.2em] uppercase font-bold">Niche Media Vault // VISUAL GRIDS</span>
          <h2 className="text-4xl md:text-5xl font-black mt-1 mb-4 font-tesla uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400">Visual Grids</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400 rounded-full mx-auto md:mx-0 shadow-[0_0_10px_rgba(253,224,71,0.5)]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img) => (
            <motion.div 
              key={img.id}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden glass-panel group cursor-pointer border-zinc-805 hover:border-cyan-500/50 transition-all shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedItem(img)}
            >
              <img 
                src={img.url} 
                alt={img.label} 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 opacity-60 group-hover:opacity-100 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />
              
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded border border-cyan-500/30 select-none">
                <span className="text-[8px] font-mono text-cyan-300 tracking-widest uppercase font-bold">{img.niche}</span>
              </div>

              <div className="absolute bottom-5 left-5 font-mono">
                <p className="text-[10px] text-[#00ffcc] font-bold tracking-wider">{img.category}</p>
                <p className="text-[8px] text-white/40 mt-1">{img.label}</p>
              </div>

              <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 rounded-full bg-[#00ffcc] flex items-center justify-center shadow-lg">
                   <Maximize2 size={12} className="text-black" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* POPUP IMMERSIVE PORTAL MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in">
            <motion.div 
              className="relative max-w-4xl w-full bg-[#020607]/95 border border-cyan-500/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,255,204,0.15)] grid grid-cols-1 md:grid-cols-2"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              {/* Left Column Image */}
              <div className="relative h-64 md:h-full min-h-[300px] border-r border-[#00f5ff]/10">
                <img 
                  src={selectedItem.url} 
                  alt={selectedItem.category} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020607] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6">
                  <span className="text-[9px] font-mono bg-[#00ffcc] text-black px-2 py-0.5 rounded font-black tracking-widest mb-1.5 inline-block">
                    {selectedItem.niche.toUpperCase()}
                  </span>
                  <h3 className="font-tesla font-bold text-white text-lg tracking-wider">{selectedItem.category}</h3>
                </div>
              </div>

              {/* Right Column Sci-Fi Telemetry Panel */}
              <div className="p-8 flex flex-col justify-between h-full space-y-6">
                <div>
                  <div className="flex justify-between items-center pb-4 border-b border-cyan-500/20">
                    <div>
                      <span className="text-[8px] font-mono text-white/40 block">SYS DIAGNOSTICS</span>
                      <span className="font-mono text-xs text-cyan-400 font-bold">{selectedItem.label}</span>
                    </div>
                    {/* Compact Close Button */}
                    <button 
                      onClick={() => setSelectedItem(null)}
                      className="p-1 px-3 rounded-md bg-cyan-500/10 border border-cyan-500/30 hover:bg-[#00ffcc] hover:text-black transition-colors text-xs font-mono"
                    >
                      CLOSE ✕
                    </button>
                  </div>

                  {/* Core Telemetry Metrics */}
                  <div className="mt-6 space-y-4">
                    <h4 className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Core Parameters</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedItem.metrics.map((m, idx) => (
                        <div key={idx} className="p-3 bg-white/[0.01] border border-zinc-900 rounded-xl">
                          <span className="text-[8px] font-mono text-white/40 block uppercase">{m.label}</span>
                          <span className="text-xs font-tesla font-black text-white">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sub-system Logs stream */}
                  <div className="mt-6 space-y-2">
                    <h4 className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Sector Event Feed</h4>
                    <div className="bg-[#010405] border border-cyan-500/10 rounded-xl p-4 font-mono text-[10px] text-[#00ffcc] space-y-1.5">
                      {selectedItem.logs.map((log, idx) => (
                        <div key={idx} className="flex items-start gap-1">
                          <span className="text-cyan-400">»</span>
                          <span>{log}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-cyan-500/10 text-center">
                  <span className="text-[9px] font-mono text-white/30 uppercase">Creator telemetry link verified. link rating 100%.</span>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Sub-System Alpha: Detailed skill portfolio cards
const Expertise = () => {
  const expertise = [
    {
      icon: Cpu,
      title: "Quantum Infrastructure",
      description: "Architecting high-performance server nodes and real-time network routes to enforce zero-latency transaction streams.",
      tags: ["High-Throughput", "Distributed Systems", "Cloud Scale"],
      diag: "99.9% STABLE"
    },
    {
      icon: Layers,
      title: "Crypto Vaults",
      description: "Securing high-tier assets with multi-sig EVM smart contracts and automated creator revenue routing ledgers.",
      tags: ["EVM-Ledger", "Solidity", "Atomic Swaps"],
      diag: "GAS REDUCED"
    },
    {
      icon: Gamepad2,
      title: "Meta-Gaming",
      description: "Developing hyper-realistic immersive virtual environments for high-stakes decentralized gaming and simulations.",
      tags: ["Unity", "GameFi", "Real-Time 3D"],
      diag: "FPS: 120 LINK"
    },
    {
      icon: MessageSquare,
      title: "Tactical AI",
      description: "Intelligent agent-driven base-automation logic that governs transaction processing security and reward verification.",
      tags: ["Gemini-Tactical", "LLM-Infra", "n8n-Ops"],
      diag: "AGENT ACTIVE"
    },
    {
      icon: Globe,
      title: "Sovereign Web",
      description: "Building interfaces for the decentralized creative ecosystem OS, optimized for low-bandwidth relay.",
      tags: ["React-Next", "PWA-Node", "Rust-Wasm"],
      diag: "SOL RETRIEVED"
    },
    {
      icon: ShieldCheck,
      title: "Frontier Defense",
      description: "Cyber-defense setups protecting creator and platform accounts from malicious actors in the metaverse.",
      tags: ["SecOps", "Zero-Trust", "Protocol Audit"],
      diag: "ZERO-DAY SAFE"
    }
  ];

  return (
    <section id="expertise" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center md:text-left">
          <span className="text-[10px] font-mono text-cyan-400 tracking-[0.2em] uppercase font-bold">Sub-System Alpha</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mt-1 mb-4 font-tesla text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400 uppercase">SKILL TREE</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400 rounded-full mx-auto md:mx-0 shadow-[0_0_10px_rgba(253,224,71,0.5)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertise.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div 
                key={index}
                className="mars-panel p-8 rounded-3xl group relative overflow-hidden flex flex-col justify-between border-cyan-550/10"
                whileHover={{ y: -5, borderColor: "rgba(0, 255, 204, 0.4)" }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div>
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-[#00ffcc]">
                    <IconComponent size={120} />
                  </div>
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/5 flex items-center justify-center border border-cyan-550/30">
                      <IconComponent className="text-cyan-400 w-6 h-6" />
                    </div>
                    <span className="text-[8px] font-mono text-[#00ffcc] border border-cyan-500/20 bg-cyan-950/20 px-2 py-0.5 rounded">
                      {item.diag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 font-tesla tracking-tight text-white">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-6 font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 rounded bg-cyan-500/5 text-[10px] font-mono text-cyan-300 border border-cyan-500/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Contact
const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto mars-panel p-12 md:p-20 rounded-[40px] text-center bg-gradient-to-br from-[#00ffcc]/5 via-transparent to-yellow-500/5 relative overflow-hidden border-cyan-500/20 shadow-[0_0_50px_rgba(253,224,71,0.06)]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00ffcc] to-yellow-400" />
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 font-tesla text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00ffcc] to-yellow-400 uppercase">
          ESTABLISH <br /> 
          LINK
        </h2>
        <p className="text-white/60 text-base md:text-xl mb-12 font-sans max-w-xl mx-auto">
          Inbound signal detected. Requesting high-bandwidth sync for creator operations in <br className="hidden md:block" /> Crypto, Gaming, and Quantum Infrastructure.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <motion.a 
            href="mailto:zvcn3xtgen@gmail.com" 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-500/20 hover:border-yellow-400/40 hover:bg-yellow-500/10 hover:shadow-[0_0_15px_rgba(253,224,71,0.25)] transition-all text-[#00ffcc] font-tesla text-[10px] uppercase font-black"
          >
            <Mail size={14} /> Signal Priority
          </motion.a>
          <motion.a 
            href="https://x.com/zacXFreeze" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-500/25 hover:border-yellow-400/50 hover:bg-yellow-500/15 transition-all text-cyan-300 hover:text-white font-tesla text-[10px] uppercase font-black shadow-[0_0_15px_rgba(253,224,71,0.3)]"
          >
            <XLogo className="w-3.5 h-3.5 fill-current" /> Follow @zacXFreeze
          </motion.a>
          <motion.a 
            href="https://github.com/M1T4U" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/5 transition-all text-cyan-400 font-tesla text-[10px] uppercase font-black"
          >
            <Github size={14} /> Source Core
          </motion.a>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-12 border-t border-cyan-500/10 relative z-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center">
        <div className="flex items-center gap-2">
          <span className="font-tesla font-bold text-xs text-white/50 tracking-widest">
            zaQ
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
            SECURE NODE
          </span>
        </div>
        <p className="text-[10px] font-mono text-white/40 tracking-wider">
          © {new Date().getFullYear()} zaQ // DIGITAL COMMAND CENTER SYNCED AT @zacXFreeze
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#020607] text-white overflow-hidden relative font-sans">
      {/* Background patterns */}
      <div className="fixed inset-0 grid-pattern pointer-events-none -z-20 opacity-40" />
      <NodeBackground />

      {/* Ambiance back-glow tracing cursor with spring feedback */}
      <motion.div 
        className="fixed top-0 left-0 w-96 h-96 glow-mars pointer-events-none -z-10 rounded-full opacity-35"
        animate={{
          x: mousePos.x - 192,
          y: mousePos.y - 192,
        }}
        transition={{ type: "spring", damping: 40, stiffness: 80 }}
      />

      {/* Retro sci-fi sweep scanner line */}
      <div className="scanline" />

      {/* Page Sections */}
      <Navbar />
      <Hero />
      <XMonetizationNode />
      <VisualFeed />
      <Expertise />
      <Contact />
      <Footer />
    </div>
  );
}
