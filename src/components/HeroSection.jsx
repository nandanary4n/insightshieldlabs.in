import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onExploreProjects, onOpenDemo }) {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const [videoOn, setVideoOn] = useState(true);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-stagger', {
        opacity: 0,
        y: 20,
        scale: 0.96,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-orb', {
        y: -12,
        rotation: 4,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-pill', {
        y: 10,
        rotation: -14,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-orb', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, heroRef);

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || 720);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || 720;
    };

    window.addEventListener('resize', handleResize);

    if (!videoOn || prefersReduced) {
      ctx.clearRect(0, 0, width, height);
      return () => window.removeEventListener('resize', handleResize);
    }

    const nodeCount = Math.min(36, Math.max(14, Math.floor((width * height) / 36000)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.4 + 0.8,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle chalkboard grid
      ctx.strokeStyle = 'rgba(66, 67, 61, 0.18)';
      ctx.lineWidth = 1;
      const gridSize = 72;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.14;
            ctx.strokeStyle = `rgba(10, 228, 72, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = 'rgba(255, 252, 225, 0.28)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [videoOn]);

  const handleExplore = () => {
    if (onExploreProjects) {
      onExploreProjects();
      return;
    }
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDemo = (e) => {
    if (onOpenDemo) {
      e.preventDefault();
      onOpenDemo();
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between pt-unit-76 pb-unit-96 border-b border-surface-25 overflow-x-clip bg-just-black"
    >
      {/* Subtle Ambient Canvas Background */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-surface-enter ${
          videoOn ? 'opacity-65' : 'opacity-0'
        }`}
      />

      {/* Ambient Video / Canvas Toggle Pill */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-unit-24 flex justify-end mb-unit-16">
        <button
          type="button"
          onClick={() => setVideoOn((prev) => !prev)}
          aria-pressed={videoOn}
          className="inline-flex items-center gap-unit-8 rounded-pill border border-surface-25 bg-off-black/80 px-unit-16 py-unit-8 font-mono text-caption text-surface-cream btn-press hover-border-cream active:scale-[0.97]"
        >
          <span
            className={`inline-block w-2 h-2 rounded-full ${
              videoOn ? 'bg-shockingly-green' : 'bg-surface-50'
            }`}
          />
          <span>VIDEO {videoOn ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* Contained monumental display + overlapping 3D organic gradients */}
      <div className="relative w-full max-w-7xl mx-auto px-unit-24">
        <div
          className="pointer-events-none absolute -top-unit-12 right-unit-24 w-64 h-64 md:w-80 md:h-80 opacity-90"
          aria-hidden="true"
        >
          <svg viewBox="0 0 420 420" fill="none" className="w-full h-full">
            <defs>
              <radialGradient id="heroOrbPink" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fec5fb" />
                <stop offset="55%" stopColor="#9d95ff" />
                <stop offset="100%" stopColor="#00bae2" />
              </radialGradient>
              <linearGradient id="heroPillGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0ae448" />
                <stop offset="100%" stopColor="#abff84" />
              </linearGradient>
            </defs>
            <path
              className="hero-orb"
              d="M295 45C360 72 396 155 375 232C354 309 278 368 198 355C118 342 66 266 78 186C90 106 168 12 295 45Z"
              fill="url(#heroOrbPink)"
              opacity="0.88"
            />
            <rect
              className="hero-pill"
              x="42"
              y="218"
              width="168"
              height="72"
              rx="36"
              transform="rotate(-18 126 254)"
              fill="url(#heroPillGreen)"
              opacity="0.92"
            />
          </svg>
        </div>

        <h1 className="hero-stagger relative z-10 font-display font-bold text-[clamp(2.75rem,8.2vw,8.25rem)] leading-[1.02] tracking-[-0.03em] text-surface-cream">
          Intelligence
          <br />
          That Protects.
        </h1>
      </div>

      {/* Subcopy, CTAs, and 3-item stat row */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-unit-24 mt-unit-76 grid grid-cols-1 lg:grid-cols-12 gap-unit-32 items-end">
        <div className="lg:col-span-7 flex flex-col gap-unit-20">
          <p className="hero-stagger font-body text-body-lg text-surface-cream max-w-prose text-pretty">
            InsightShield Labs engineers AI-powered products across real-time voice &amp; interview
            intelligence, health diagnostics, RF signal detection, and process automation.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-unit-16 pt-unit-8">
            <button
              type="button"
              onClick={handleExplore}
              className="cta-gradient-stroke btn-press hover-fade inline-flex items-center justify-center rounded-pill active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-shockingly-green"
            >
              <span className="inline-flex items-center justify-center rounded-pill bg-just-black px-unit-24 py-unit-16 font-body text-body font-semibold text-surface-cream">
                Explore Projects
              </span>
            </button>

            <a
              href="#contact"
              className="btn-press hover-fade inline-flex items-center justify-center rounded-pill border border-surface-cream bg-transparent px-unit-24 py-unit-16 font-body text-body font-semibold text-surface-cream active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-surface-cream"
            >
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        <div className="hero-stagger lg:col-span-5 grid grid-cols-3 gap-unit-16 border-t border-surface-25 pt-unit-24">
          <div className="flex flex-col gap-unit-8">
            <span className="font-subheading text-subheading-mobile text-shockingly-green tabular-nums">
              4+
            </span>
            <span className="font-caption text-caption text-surface-cream">Active Projects</span>
          </div>
          <div className="flex flex-col gap-unit-8">
            <span className="font-subheading text-subheading-mobile text-pink tabular-nums">
              100%
            </span>
            <span className="font-caption text-caption text-surface-cream">On-Device AI</span>
          </div>
          <div className="flex flex-col gap-unit-8">
            <span className="font-subheading text-subheading-mobile text-blue">Lab</span>
            <span className="font-caption text-caption text-surface-cream">
              Early-Stage Startup
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
