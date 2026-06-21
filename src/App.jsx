import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { ArrowUpRight, Mail, Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import './topo.css';
import FloatingDock from './components/FloatingDock';
import FooterQuote from './components/FooterQuote';
gsap.registerPlugin(ScrollTrigger, useGSAP);

// Custom Cursor
const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useGSAP(() => {
    const onMouseMove = (e) => {
      gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' });
      gsap.to(followerRef.current, { x: e.clientX, y: e.clientY, duration: 0.5, ease: 'power2.out' });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.project-card')) {
        gsap.to(cursorRef.current, { scale: 0.5, backgroundColor: '#000', duration: 0.2 });
        gsap.to(followerRef.current, { scale: 1.5, borderColor: '#000', backgroundColor: 'transparent', duration: 0.2 });
      } else {
        gsap.to(cursorRef.current, { scale: 1, backgroundColor: '#000', duration: 0.2 });
        gsap.to(followerRef.current, { scale: 1, borderColor: 'rgba(0,0,0,0.1)', backgroundColor: 'transparent', duration: 0.2 });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  });

  return (
    <>
      <div ref={cursorRef} className="fixed top-0 left-0 w-3 h-3 bg-black rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2" />
      <div ref={followerRef} className="fixed top-0 left-0 w-10 h-10 border border-black/10 rounded-full pointer-events-none z-40 transform -translate-x-1/2 -translate-y-1/2 transition-all" />
    </>
  );
};

// Abstract 3D Element
const AbstractShape = () => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      // Tie rotation and position to scroll for that Awwwards feel
      const scrollY = window.scrollY;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 + scrollY * 0.001;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 + scrollY * 0.0015;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 + scrollY * 0.001;
      // Slight scale effect based on scroll
      const scale = 1.8 + Math.min(scrollY * 0.0005, 0.5);
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={1.8}>
        <MeshDistortMaterial color="#ffffff" distort={0.5} speed={2} roughness={0.1} metalness={0.8} clearcoat={1} clearcoatRoughness={0.1} />
      </Sphere>
    </Float>
  );
};

const Scene = () => {
  return (
    <div className="fixed top-0 right-0 w-1/2 h-screen -z-10 opacity-70 pointer-events-none hidden md:block">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={2} />
        <directionalLight position={[2, 5, 2]} intensity={3} />
        <AbstractShape />
      </Canvas>
    </div>
  );
};

// Magnetic Button Component
const MagneticButton = ({ children, className, onClick, href }) => {
  const magnetic = useRef(null);

  useGSAP(() => {
    const xTo = gsap.quickTo(magnetic.current, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const yTo = gsap.quickTo(magnetic.current, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = magnetic.current.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      xTo(x * 0.35);
      yTo(y * 0.35);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    magnetic.current.addEventListener("mousemove", handleMouseMove);
    magnetic.current.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (magnetic.current) {
        magnetic.current.removeEventListener("mousemove", handleMouseMove);
        magnetic.current.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  });

  const Tag = href ? 'a' : 'div';

  return (
    <Tag ref={magnetic} href={href} onClick={onClick} className={`inline-block cursor-pointer ${className}`}>
      {children}
    </Tag>
  );
};

// Copy Email Button
const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('anukalpsingh2003@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <MagneticButton 
      onClick={handleCopy}
      className="h-16 px-8 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all duration-300 uppercase text-xs font-bold tracking-widest min-w-[160px]"
    >
      <span className="flex items-center justify-center gap-2 h-full w-full">
        {copied ? <Check size={18} /> : <Mail size={18} />}
        <span>{copied ? 'Copied!' : 'Email Me'}</span>
      </span>
    </MagneticButton>
  );
};

// Squiggly Hover Text Component
const SquigglyHoverText = ({ children }) => {
  return (
    <span className="group relative inline-block">
      <span className="relative z-10 transition-opacity duration-300 group-hover:opacity-30">
        {children}
      </span>
      <svg 
        className="absolute top-1/2 left-[-10%] w-[120%] h-[200%] -translate-y-1/2 pointer-events-none" 
        viewBox="0 0 100 24" 
        preserveAspectRatio="none"
      >
        <path 
          d="M 0 12 L 20 12 C 35 12, 40 4, 50 4 C 60 4, 60 20, 70 20 C 80 20, 85 12, 100 12" 
          stroke="currentColor" 
          strokeWidth="3" 
          fill="none" 
          strokeLinecap="round"
          pathLength="100"
          className="transition-all duration-500 ease-out [stroke-dasharray:100] [stroke-dashoffset:100] group-hover:[stroke-dashoffset:0]"
        />
      </svg>
    </span>
  );
};

// Portrixe Inspired Navbar
const Navbar = () => (
  <nav className="fixed top-0 w-full p-6 md:px-12 flex justify-between items-center z-30 mix-blend-difference text-white pointer-events-none">
    <div className="font-bold tracking-tighter text-xl uppercase cursor-pointer pointer-events-auto">Anukalp.</div>
  </nav>
);

// Cinematic Preloader
const Preloader = () => {
  const comp = useRef(null);
  
  useGSAP(() => {
    const t1 = gsap.timeline();
    t1.to('.counter', {
      innerHTML: 100,
      duration: 2,
      snap: "innerHTML",
      ease: "power2.inOut"
    })
    .to('.preloader', {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut",
      delay: 0.2
    }, "-=0.2")
    .to('.counter-wrapper', {
      opacity: 0,
      duration: 0.5
    }, "<");
  });

  return (
    <div ref={comp} className="preloader fixed inset-0 z-[100] bg-black text-white flex flex-col items-center justify-center">
      <div className="counter-wrapper flex items-end">
        <span className="counter text-[15vw] font-black leading-none">0</span>
        <span className="text-[3vw] font-bold mb-[2vw] text-gray-500">%</span>
      </div>
    </div>
  );
};

// 3D Tilt Card Component
const TiltCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const envelopeRef = useRef(null);
  const flapRef = useRef(null);
  const letterRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!envelopeRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xPct = (x / rect.width - 0.5) * 2;
    const yPct = (y / rect.height - 0.5) * 2;

    gsap.to(envelopeRef.current, {
      rotateX: -yPct * 20,
      rotateY: xPct * 20,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000
    });
  };

  const handleMouseEnter = () => {
    if (flapRef.current && letterRef.current) {
      gsap.to(flapRef.current, { 
        rotateX: 180, 
        duration: 0.6, 
        ease: "power2.inOut",
        onUpdate: function() {
          if (this.progress() > 0.5) flapRef.current.style.zIndex = 5;
        }
      });
      gsap.to(letterRef.current, { yPercent: -75, opacity: 1, duration: 0.6, delay: 0.2, ease: "back.out(1.2)" });
    }
  };

  const handleMouseLeave = (e) => {
    if (!envelopeRef.current) return;
    gsap.to(envelopeRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 1,
      ease: 'elastic.out(1, 0.3)'
    });
    
    if (flapRef.current && letterRef.current) {
      gsap.to(letterRef.current, { yPercent: 0, opacity: 0, duration: 0.4, ease: "power2.in" });
      gsap.to(flapRef.current, { 
        rotateX: 0, 
        duration: 0.6, 
        delay: 0.2, 
        ease: "power2.inOut",
        onUpdate: function() {
          if (this.progress() > 0.5) flapRef.current.style.zIndex = 30;
        }
      });
    }
  };

  return (
    <div className="horizontal-panel w-screen flex-shrink-0 flex items-center justify-center h-screen px-6 md:px-24">
      <a 
        href={project.link} 
        onClick={(e) => {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent('triggerLinkTransition', { detail: project.link }));
        }}
        className="w-full max-w-6xl group relative cursor-pointer flex flex-col md:flex-row items-center gap-12 mt-24 md:mt-40 p-6 md:p-12 md:pl-16"
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* The Architectural Tech Border */}
        <div className="absolute inset-0 pointer-events-none hidden md:block z-0">
          {/* Main Rectangle (Bottom and Right edges only) */}
          <div className="absolute top-0 bottom-0 left-8 right-0 border-r border-b border-black/80 group-hover:border-black transition-colors"></div>
          
          {/* Left Side Lines (with perfectly sized Arrow Notch) */}
          <div className="absolute top-0 left-8 w-[1px] bottom-40 bg-black/80 group-hover:bg-black transition-colors"></div>
          {/* Notch Top Horizontal (from -left-12 to left-8 => width 20) */}
          <div className="absolute bottom-40 -left-12 w-20 h-[1px] bg-black/80 group-hover:bg-black transition-colors"></div>
          {/* Notch Vertical */}
          <div className="absolute bottom-12 -left-12 w-[1px] h-28 bg-black/80 group-hover:bg-black transition-colors"></div>
          {/* Notch Bottom Horizontal */}
          <div className="absolute bottom-12 -left-12 w-20 h-[1px] bg-black/80 group-hover:bg-black transition-colors"></div>
          {/* Left Vertical Bottom */}
          <div className="absolute bottom-0 left-8 w-[1px] h-12 bg-black/80 group-hover:bg-black transition-colors"></div>

          {/* Top Side Lines (with Dynamic Letter Notch) */}
          {/* Top Left Line */}
          <div className="absolute top-0 left-8 right-[45%] h-[1px] bg-black/80 group-hover:bg-black transition-colors"></div>
          {/* Top Right Line */}
          <div className="absolute top-0 left-[95%] right-0 h-[1px] bg-black/80 group-hover:bg-black transition-colors"></div>
          {/* Dynamic Pop-up Notch (Shortened to 80px) */}
          <div className="absolute top-0 left-[55%] right-[5%] border-t border-l border-r border-black/80 group-hover:border-black h-0 group-hover:h-[80px] group-hover:-top-[80px] transition-all duration-[600ms] delay-[150ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)]"></div>
        </div>

        {/* Text Side */}
        <div className="flex-1 z-10 w-full mb-12 md:mb-0">
          <span className="text-gray-400 uppercase tracking-widest text-sm font-bold mb-4 block">
            0{index + 1} // {project.category}
          </span>
          <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.85]">
            <SquigglyHoverText>{project.title}</SquigglyHoverText>
          </h3>
          
          {/* Arrow Button (Centered perfectly inside the -left-12 notch) */}
          <div className="mt-8 md:absolute md:bottom-[4.5rem] md:-left-2 w-12 h-12 md:w-16 md:h-16 rounded-full border border-black/20 md:border-black/80 flex items-center justify-center group-hover:bg-black group-hover:border-black group-hover:text-white transition-all duration-500 transform group-hover:-rotate-45 bg-[#f8f8f8]">
            <ArrowUpRight size={24} strokeWidth={2} />
          </div>
        </div>

        {/* Envelope Side */}
        <div className="flex-1 w-full aspect-square relative z-0 pointer-events-none flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
          <div ref={envelopeRef} className="w-[90%] md:w-[80%] h-[55%] relative shadow-[0_30px_60px_rgba(0,0,0,0.15)] rounded-xl" style={{ transformStyle: 'preserve-3d' }}>
            
            {/* The Letter (Description) */}
            <div 
              ref={letterRef}
              className="absolute inset-x-2 top-2 bottom-2 bg-[#111] border border-white/20 rounded-xl p-4 md:p-8 flex flex-col opacity-0 z-10"
            >
              <div className="text-white text-xs md:text-sm font-medium leading-relaxed custom-scrollbar overflow-y-auto max-h-full pr-2">
                {project.description}
              </div>
            </div>

            {/* Back of Envelope */}
            <div className="absolute inset-0 bg-[#e5e5e5] rounded-xl z-0 border border-gray-300"></div>

            {/* Front Flaps (Static) */}
            <div className="absolute inset-0 z-20 pointer-events-none flex items-end rounded-xl overflow-hidden">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full drop-shadow-2xl">
                {/* Left Triangle */}
                <path d="M 0 0 L 50 50 L 0 100 Z" fill="#ebebeb" />
                {/* Right Triangle */}
                <path d="M 100 0 L 50 50 L 100 100 Z" fill="#e0e0e0" />
                {/* Bottom Triangle */}
                <path d="M 0 100 L 50 50 L 100 100 Z" fill="#f5f5f5" stroke="#fff" strokeWidth="0.5" />
              </svg>
            </div>

            {/* Top Flap (Animated) */}
            <div 
              ref={flapRef}
              className="absolute top-0 left-0 w-full h-[55%] z-30 origin-top pointer-events-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front of flap (visible when closed) */}
              <div className="absolute top-0 left-0 w-full h-full drop-shadow-md" style={{ backfaceVisibility: 'hidden' }}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                  <path d="M 0 0 L 50 100 L 100 0 Z" fill="#fafafa" stroke="#e0e0e0" strokeWidth="0.5" />
                </svg>
                {/* Wax Seal */}
                <div 
                  className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-14 h-14 md:w-16 md:h-16 bg-[#7c0a02] flex items-center justify-center z-50 pointer-events-none drop-shadow-xl" 
                  style={{ 
                    borderRadius: '48% 52% 45% 55% / 55% 45% 50% 50%', 
                    boxShadow: 'inset 0 4px 4px rgba(255,255,255,0.1), inset 0 -4px 6px rgba(0,0,0,0.5)' 
                  }}
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#4a0401] flex items-center justify-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]">
                    <span className="font-serif italic font-bold text-xl md:text-2xl text-[#d9b3b3] opacity-90 tracking-tighter" style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}>
                      AS
                    </span>
                  </div>
                </div>
              </div>
              {/* Back of flap (visible when open) */}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute top-0 left-0 w-full h-full" style={{ backfaceVisibility: 'hidden', transform: 'rotateX(180deg)' }}>
                <path d="M 0 0 L 50 100 L 100 0 Z" fill="#d4d4d4" />
              </svg>
            </div>
            
            {/* Title printed on envelope */}
            <div className="absolute bottom-4 left-4 right-4 z-40 flex flex-col pointer-events-none mix-blend-multiply overflow-hidden">
              <span className="font-black tracking-tighter text-black/10 text-3xl md:text-5xl uppercase leading-none truncate">
                CONFIDENTIAL
              </span>
              <span className="font-bold tracking-widest text-[#666] text-[10px] md:text-xs uppercase mt-1 truncate">
                // {project.category}
              </span>
            </div>

          </div>
        </div>
      </a>
    </div>
  );
};

// About Section Component

const AboutSection = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    // Infinite marquee animation
    gsap.to('.marquee-track', {
      xPercent: -50,
      ease: "none",
      duration: 15,
      repeat: -1
    });

    // Profile picture and signature enter animation
    gsap.from('.about-enter', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
      },
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
      ease: 'power3.out'
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="about-section relative w-full h-[100vh] z-[5] bg-[#111] bg-topography-dark text-white overflow-hidden flex items-center justify-center">
      {/* Infinite Marquee Background */}
      <div className="absolute top-1/2 left-0 w-[200vw] -translate-y-1/2 whitespace-nowrap opacity-10 pointer-events-none z-0">
        <h1 className="marquee-track text-[22vw] font-black uppercase tracking-tighter leading-none">
          QUANTITATIVE SYSTEMS & ALGORITHMIC STRATEGIES &bull; QUANTITATIVE SYSTEMS & ALGORITHMIC STRATEGIES &bull;
        </h1>
      </div>

      {/* Center Portrait */}
      <div className="about-enter relative z-10 w-full max-w-sm md:max-w-md mx-auto aspect-[9/16] md:aspect-[3/4] overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-center grayscale"
          style={{ backgroundImage: "url('/images/profile.png')" }}
        />
      </div>

      {/* Hand-coded SVG Traced Signature */}
      <div className="about-enter absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none w-3/4 max-w-[350px]">
        <svg viewBox="0 0 160 180" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] opacity-90">
          <path d="
            M 25 100 
            C 15 40, 5 30, 15 60
            C 25 110, 15 130, 25 120
            C 35 110, 40 90, 50 105
            Q 60 120, 75 85
            Q 85 115, 100 90
            L 125 30
            L 110 150
            C 105 170, 95 160, 105 130
            Q 120 90, 145 100
          " />
          <path d="M 80 60 L 86 58" strokeWidth="4" />
        </svg>
      </div>
    </section>
  );
};

const experienceData = [
  {
    category: "Professional Experience",
    items: [
      {
        title: "Financial & Data Analyst Intern",
        company: "Bharat Heavy Electricals Limited (BHEL) - PEM Division, Noida",
        date: "Jun — Jul 2025",
        description: (
          <ul className="list-disc pl-4 space-y-3 opacity-90 mt-4">
            <li>Analysed spend concentration across 180+ vendor accounts (₹850Cr+ outlay), identifying top-5 concentration at 58%; structured findings into an executive presentation that directly drove Finance leadership's capital-allocation decisions.</li>
            <li>Engineered a Python anomaly-detection model flagging 37 discrepant orders/month at 92% accuracy, cutting manual audit cycle time by ~70% and eliminating operational risk from manual tracking.</li>
            <li>Automated KPI reporting by compressing hours manual Excel cycle into a 15-minute dashboard pipeline, freeing ~160 analyst hours/month for Finance and Procurement leadership.</li>
          </ul>
        )
      }
    ]
  },
  {
    category: "Certifications",
    items: [
      {
        title: "Yale Financial Markets (Robert Shiller)",
        company: "Yale University",
        date: "2026",
        description: null
      },
      {
        title: "Introduction to Corporate Finance",
        company: "Wharton School, UPenn",
        date: "2026",
        description: null
      },
      {
        title: "Akuna Capital Options 101",
        company: "Akuna Capital University",
        date: "2026",
        description: null
      },
      {
        title: "McKinsey Forward Program",
        company: "McKinsey & Company",
        date: "2025",
        description: null
      }
    ]
  },
  {
    category: "Education",
    items: [
      {
        title: "B.Tech — Electronics and Computer Engineering",
        company: "Vellore Institute of Technology (VIT), Chennai",
        date: "2022 — 2026",
        description: null
      }
    ]
  }
];

const ExperienceSection = () => {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);

  useGSAP(() => {
    // We removed the x/y animations from the categories because GSAP transforms (translate) 
    // break CSS `position: sticky` on the left column.
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="experience" className="w-full bg-[#111] bg-topography-dark text-white pb-32 relative z-[25]">
      <div className="sticky top-0 w-full pt-16 md:pt-24 pb-8 bg-[#111]/95 backdrop-blur-xl z-[30] border-b border-white/10 mb-16 md:mb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="background-title text-5xl md:text-7xl font-black uppercase tracking-tighter inline-block">
            <SquigglyHoverText>Background</SquigglyHoverText>
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-32 md:gap-48 mt-8">
          {experienceData.map((section, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-12 md:gap-24 relative">
              {/* Left Column: Sticky Category Title */}
              <div className="md:w-1/3">
                <div className="md:sticky md:top-64 exp-category">
                  <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white/90">
                    {section.category}
                  </h3>
                  <div className="w-12 h-1 bg-white/20 mt-6"></div>
                </div>
              </div>

              {/* Right Column: Scrolling Items */}
              <div className="md:w-2/3 flex flex-col gap-16 md:gap-24">
                {section.items.map((item, i) => (
                  <div key={i} className="group cursor-default relative exp-item">
                    <div className="absolute -left-8 top-2 w-2 h-2 rounded-full bg-white/20 group-hover:bg-white transition-colors duration-300 hidden md:block"></div>
                    <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4 gap-2 md:gap-0">
                      <h4 className="text-2xl md:text-3xl font-bold uppercase tracking-wide group-hover:text-gray-300 transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-gray-400 font-medium tracking-widest text-sm uppercase shrink-0">
                        {item.date}
                      </span>
                    </div>
                    <div className="text-lg font-medium text-white/60 tracking-widest uppercase">
                      {item.company}
                    </div>
                    {item.description && (
                      <div className="text-gray-400 leading-relaxed max-w-2xl text-base md:text-lg">
                        {item.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Global Link Transition Overlay
const LinkTransition = () => {
  const curtainRef = useRef(null);

  useEffect(() => {
    const handleTransition = (e) => {
      const href = e.detail;
      const t1 = gsap.timeline();
      
      t1.to(curtainRef.current, {
        scaleY: 1,
        transformOrigin: 'bottom',
        duration: 1,
        ease: 'power3.inOut',
        onComplete: () => {
          window.open(href, '_blank');
        }
      })
      .to(curtainRef.current, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1,
        ease: 'power3.inOut',
        delay: 1.2
      });
    };

    window.addEventListener('triggerLinkTransition', handleTransition);
    return () => window.removeEventListener('triggerLinkTransition', handleTransition);
  }, []);

  return (
    <div 
      ref={curtainRef} 
      className="fixed inset-0 z-[999] bg-[#111] pointer-events-none flex flex-col items-center justify-center"
      style={{ transform: 'scaleY(0)' }}
    >
      <div className="w-16 h-[2px] bg-white/20 overflow-hidden relative">
        <div className="absolute top-0 left-0 h-full bg-white w-full origin-left animate-pulse" />
      </div>
      <span className="text-gray-400 text-xs tracking-[0.3em] uppercase mt-4 font-bold">Redirecting</span>
    </div>
  );
};

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      
      // Velocity Skew Effect (Lando Norris style)
      // Skew elements that have the .velocity-skew class based on scroll speed
      if (Math.abs(e.velocity) > 0) {
        gsap.to('.velocity-skew', {
          skewY: e.velocity * 0.2,
          ease: 'power3.out',
          overwrite: 'auto',
          duration: 0.5,
        });
      } else {
        gsap.to('.velocity-skew', {
          skewY: 0,
          ease: 'power3.out',
          overwrite: 'auto',
          duration: 0.5,
        });
      }
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  useGSAP(() => {
    // Landing Sequence: Circle Wipe + Curtain Overlap
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".landing-pin-container",
        start: "top top",
        end: "+=300%", // 300vh total pin: 100vh wipe + 100vh hold + 100vh curtain overlap
        pin: true,
        pinSpacing: false, // CRITICAL: false allows the #work section to slide OVER this container!
        scrub: true
      }
    });

    // 1. Circle Wipe IN (Takes the first 100vh)
    tl.to(".hero-layer", {
      clipPath: "circle(150% at 50% 50%)",
      duration: 1,
      ease: "none"
    })
    // 2. Hold state (Takes the remaining 200vh while reading + #work slides up)
    .to({}, { duration: 2 });

    // Projects Section GSAPll animation
    gsap.utils.toArray('.project-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
        },
        y: 100,
        opacity: 0,
        duration: 1,
      });
    });

    // Hero elements scrub from left
    gsap.from('.hero-left', {
      x: -window.innerWidth / 2,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "200vh top",
        scrub: 1
      }
    });

    // Hero elements scrub from right
    gsap.from('.hero-right', {
      x: window.innerWidth / 2,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "200vh top",
        scrub: 1
      }
    });

    // Hero elements scrub from bottom
    gsap.from('.hero-bottom', {
      y: 150,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "200vh top",
        scrub: 1
      }
    });

    // Removed the conflicting fade-in animation to restore original scrub behavior

    // Footer animation
    gsap.from('.footer-content', {
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 70%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    // Email button scrub animation
    gsap.fromTo('.email-btn-container', {
      scale: 0,
      y: 150,
      opacity: 0
    }, {
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 70%',
        end: 'center 40%',
        scrub: 1,
      },
      scale: 2,
      y: 0,
      opacity: 1,
      ease: 'power2.out'
    });
    // Horizontal scroll for projects
    const panels = gsap.utils.toArray('.horizontal-panel');
    if (panels.length > 0) {
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: "#work",
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          end: () => "+=" + window.innerWidth * panels.length,
          refreshPriority: 1
        }
      });

      // Fade and shrink the "Selected Works" header when horizontal scrolling starts
      gsap.to('.selected-works-header', {
        opacity: 0,
        scale: 0.9,
        y: -50,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#work",
          start: "top top",
          end: () => "+=" + window.innerWidth, // Fades out completely by the time you reach the second panel
          scrub: true
        }
      });
    }

    // Curtain reveal effect for the Hero section removed, replaced by timeline above
  }, { scope: containerRef });

  const projects = [
    { 
      title: 'Dispersion Agent', 
      category: 'Algorithmic Trading / Python', 
      link: 'https://github.com/let-me2004/ProjectCognito-', 
      image: '/images/dispersion_agent_light.png',
      description: 'An autonomous agent designed for algorithmic dispersion trading in options markets, utilizing statistical arbitrage to capture volatility premium across index constituents.'
    },
    { 
      title: 'Equity Research Platform', 
      category: 'Data Science / Pandas', 
      link: 'https://dharma-platform.vercel.app/', 
      image: '/images/equity_research_light.png',
      description: 'A comprehensive quantitative equity research platform built in Python, featuring real-time market regime detection, smart money tracking, and automated execution via Upstox APIs.'
    },
    { 
      title: 'Stock Analysis Engine', 
      category: 'Machine Learning / React', 
      link: 'https://stock-analysis-eta-six.vercel.app/', 
      image: '/images/stock_analysis_light.png',
      description: 'A machine learning-powered stock analysis engine featuring real-time data ingestion, predictive modeling, and interactive dashboards for data-driven investment decisions.'
    },
    { 
      title: 'Hydra-HFT', 
      category: 'Low-Latency Hybrid Trading Engine (C++/Python)', 
      link: 'https://github.com/let-me2004/Hydra-HFT', 
      image: '/images/quant_strategies_light.png',
      description: 'A low-latency hybrid trading engine built in C++ and Python, featuring a custom LSTM-PPO Reinforcement Learning agent for optimized market-making and dynamic alpha-generating strategies.'
    },
  ];

  return (
    <main id="about" ref={containerRef} className="relative w-full bg-white text-black selection:bg-black selection:text-white">
      <LinkTransition />
      <Preloader />
      <CustomCursor />
      <Navbar />
      <FloatingDock />
      <Scene />

      {/* Landing Sequence: Pinned Container */}
      <div className="landing-pin-container w-full h-screen relative overflow-hidden z-10">
        
        {/* Base Layer: Dark About Section */}
        <div className="about-layer absolute inset-0 z-0">
          <AboutSection />
        </div>

        {/* Top Layer: White Hero Section (Starts hidden, grows to reveal) */}
        <div 
          className="hero-layer absolute inset-0 z-10" 
          style={{ clipPath: "circle(0% at 50% 50%)" }}
        >
          <section className="hero-section w-full h-full bg-[#f8f8f8] bg-topography-light flex flex-col px-6 md:px-12 pt-24 pb-8 md:pb-12 relative overflow-hidden">
            
            {/* Center Content (Takes available space and centers vertically) */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">
                {/* Huge Name */}
                <h1 className="hero-left text-[14vw] md:text-[10vw] font-black uppercase tracking-tighter leading-[0.85] text-black">
                  <SquigglyHoverText>Anukalp</SquigglyHoverText><br />
                  <SquigglyHoverText>Singh</SquigglyHoverText> <span className="text-[6vw] md:text-[3.5vw] text-gray-400 font-bold tracking-tight lowercase">(manny)</span>
                </h1>

                {/* Giant Quote */}
                <div className="hero-right md:w-1/2 md:text-right">
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.9] text-black/10">
                    "Behind<br/>Every<br/>Impossible<br/>Dream,<br/>There's A<br/><span className="text-black">Dreamer.</span>"
                  </h2>
                </div>
              </div>
            </div>

            {/* Bottom Metadata (Sits naturally at bottom, never overlaps) */}
            <div className="w-full flex flex-col md:flex-row justify-between items-end gap-6 md:gap-0 z-10 pointer-events-none mt-8">
              <div className="max-w-md">
                <p className="hero-left text-gray-500 font-medium tracking-wide text-sm md:text-base uppercase leading-relaxed">
                  A researcher. I love capital markets and building algorithmic strategies.
                </p>
              </div>
              
              <div className="flex flex-col gap-1">
                <p className="hero-bottom text-gray-400 font-bold tracking-widest text-xs uppercase">Availability</p>
                <p className="hero-bottom text-black font-semibold tracking-tight text-base">Open to work</p>
              </div>

              <div className="flex flex-col gap-1 md:text-right">
                <p className="hero-right text-gray-400 font-bold tracking-widest text-xs uppercase">Location</p>
                <p className="hero-right text-black font-semibold tracking-tight text-base">Delhi, India</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Manual Spacer for Curtain Delay */}
      {/* This spacer provides 200vh of pure scrolling (Wipe + Hold) BEFORE the #work section reaches the bottom of viewport and starts sliding over. */}
      <div className="w-full h-[200vh] pointer-events-none relative z-10"></div>

      {/* 4. PROJECTS SECTION */}
      <section id="work" className="works-container w-full h-screen relative z-[20] bg-[#f8f8f8] bg-topography-light rounded-t-[3rem] md:rounded-t-[5rem] overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
        
        {/* Fixed Title specific to Works Section */}
        <div className="absolute top-16 md:top-24 left-6 md:left-12 z-40 selected-works-header pointer-events-none origin-top">
          <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12">
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight pointer-events-auto cursor-default"><SquigglyHoverText>Selected Works</SquigglyHoverText></h2>
            <span className="text-gray-400 font-medium tracking-widest text-sm md:text-lg uppercase hidden md:block">(01 &mdash; {projects.length.toString().padStart(2, '0')})</span>
          </div>
        </div>

        {/* The scrolling track */}
        <div className="horizontal-scroll-container flex flex-nowrap w-[400vw] h-full">
          {projects.map((p, i) => (
            <TiltCard key={i} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* 5. EXPERIENCE SECTION */}
      <ExperienceSection />

      {/* 6. NIETZSCHE QUOTE */}
      <FooterQuote />

      {/* Footer / Contact */}
      <footer id="contact" className="w-full py-32 px-6 md:px-12 bg-[#111] bg-topography-dark text-white flex flex-col justify-between min-h-screen">
        <div className="footer-content flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <p className="uppercase text-sm tracking-widest text-gray-400 mb-8 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-400"></span>
              Have an idea?
            </p>
            <h2 className="text-[10vw] font-black uppercase tracking-tighter leading-[0.85] cursor-pointer inline-block">
              <SquigglyHoverText>Let's work<br/>together.</SquigglyHoverText>
            </h2>
          </div>
          
          <div className="flex flex-col gap-4 text-xl md:text-3xl font-black uppercase tracking-tighter md:text-right md:mt-24">
            <MagneticButton href="#work" className="hover:text-gray-400 transition-colors"><SquigglyHoverText>Work</SquigglyHoverText></MagneticButton>
            <MagneticButton href="#about" className="hover:text-gray-400 transition-colors"><SquigglyHoverText>About</SquigglyHoverText></MagneticButton>
            <MagneticButton href="#contact" className="hover:text-gray-400 transition-colors"><SquigglyHoverText>Contact</SquigglyHoverText></MagneticButton>
          </div>
        </div>

        <div className="flex-1 flex justify-center items-center w-full mt-12 mb-12 email-btn-container will-change-[transform,opacity]">
          <CopyEmailButton />
        </div>

        <div className="footer-content mt-auto flex flex-col md:flex-row justify-between items-center md:items-end gap-12 border-t border-white/10 pt-12">
          
          {/* Left Column */}
          <div className="text-center md:text-left w-full md:w-1/2">
            <p className="text-gray-400 uppercase tracking-widest text-sm font-medium">Local Time</p>
            <p className="text-xl font-bold mt-1 tracking-tight">Delhi, India</p>
          </div>
          
          {/* Right Column */}
          <div className="text-center md:text-right w-full md:w-1/2">
            <p className="text-gray-400 uppercase tracking-widest text-sm font-medium">© {new Date().getFullYear()}</p>
            <p className="text-xl font-bold mt-1 tracking-tight">Anukalp Singh</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
