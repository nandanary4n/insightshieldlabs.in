import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, ShieldCheck, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    code: '01 / Intelligence',
    title: 'AI-First Engineering',
    description:
      'Every product is built around intelligent models — CNN, LSTM, and beyond — tuned for real-world constraints.',
    colorClass: 'text-shockingly-green',
    hoverBorder: 'hover:border-shockingly-green',
    gradFrom: '#0ae448',
    gradTo: '#00bae2',
    Icon: Cpu,
  },
  {
    code: '02 / Security',
    title: 'Privacy by Design',
    description:
      'On-device inference and minimal data collection are non-negotiable defaults across every system we ship.',
    colorClass: 'text-pink',
    hoverBorder: 'hover:border-pink',
    gradFrom: '#fec5fb',
    gradTo: '#9d95ff',
    Icon: ShieldCheck,
  },
  {
    code: '03 / Execution',
    title: 'Rapid Iteration',
    description:
      'From hypothesis to working prototype, we move fast and ship real things that run reliably in production.',
    colorClass: 'text-orangey',
    hoverBorder: 'hover:border-orangey',
    gradFrom: '#ff8709',
    gradTo: '#abff84',
    Icon: Zap,
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.reveal-card', {
        y: 20,
        opacity: 0,
        scale: 0.98,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.pillar-icon-badge', {
        scale: 0.85,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.utils.toArray('.pillar-orb').forEach((orb, idx) => {
        gsap.to(orb, {
          y: idx % 2 === 0 ? -5 : 5,
          rotation: idx % 2 === 0 ? 4 : -4,
          duration: 3.2 + idx * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-unit-96 border-b border-surface-25 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-unit-24 flex flex-col gap-unit-32">
        <div className="flex flex-col gap-unit-16 max-w-4xl">
          <h2 className="font-heading font-bold text-heading text-surface-cream text-balance">
            A Lab Built on Deep Technology
          </h2>
          <p className="font-body text-body-lg text-surface-cream max-w-prose text-pretty">
            InsightShield Labs is an early-stage deep-tech startup focused on building intelligent,
            privacy-first products that solve real-world problems — from personal health to physical
            security. We work at the intersection of machine learning, embedded systems, and
            automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-unit-24 items-stretch pt-unit-16">
          {PILLARS.map(({ code, title, description, colorClass, hoverBorder, gradFrom, gradTo, Icon }, idx) => (
            <article
              key={code}
              className={`reveal-card bg-off-black border border-surface-25 ${hoverBorder} rounded-lg p-unit-24 flex flex-col justify-between gap-unit-16 h-full transition-[border-color,transform] duration-state-change active:scale-[0.99]`}
            >
              <div className="flex flex-col gap-unit-16">
                <header className="flex items-center justify-between gap-unit-12">
                  <span className={`font-mono text-body-sm ${colorClass}`}>{code}</span>
                  <span className="pillar-icon-badge">
                    <Icon size={20} className={colorClass} aria-hidden="true" />
                  </span>
                </header>

                {/* Organic gradient stage (applied from ShowcaseGrid) */}
                <div className="h-20 rounded-lg bg-just-black border border-surface-25 flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 120 56" className="pillar-orb w-28 h-14" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id={`pillarGrad-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={gradFrom} />
                        <stop offset="100%" stopColor={gradTo} />
                      </linearGradient>
                    </defs>
                    <circle cx="42" cy="28" r="18" fill={`url(#pillarGrad-${idx})`} opacity="0.9" />
                    <rect x="64" y="14" width="36" height="28" rx="14" stroke={gradFrom} strokeWidth="1.5" opacity="0.7" />
                  </svg>
                </div>

                <h3 className="font-subheading font-bold text-subheading-mobile text-surface-cream">{title}</h3>
                <p className="font-body text-body text-surface-cream text-pretty">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
