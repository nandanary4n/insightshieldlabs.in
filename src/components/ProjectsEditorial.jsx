import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data/projectsData';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  { id: 'all', label: 'All', activeBorder: 'border-surface-cream text-surface-cream' },
  { id: 'edtech', label: 'EdTech', activeBorder: 'border-shockingly-green text-shockingly-green' },
  { id: 'health', label: 'Health', activeBorder: 'border-pink text-pink' },
  { id: 'defense', label: 'Defense', activeBorder: 'border-orangey text-orangey' },
  { id: 'automation', label: 'Automation', activeBorder: 'border-lilac text-lilac' },
  { id: 'stealth', label: 'Stealth', activeBorder: 'border-blue text-blue' },
];

const EDITORIAL_ROWS = [
  {
    id: 'prep-ai',
    category: 'edtech',
    label: 'Prep AI',
    badge: 'New · Live',
    accentText: 'text-shockingly-green',
    subhead: 'Real-time AI mock interviews, speech feedback & coding studio.',
    body: 'An end-to-end interview preparation platform for students and job seekers. Streams 16kHz microphone audio over WebSockets for real-time AI voice interviews, scores confidence and filler words, pairs with an in-browser Monaco coding studio, and parses PDF/DOCX resumes for tailored study guides.',
    tags: ['React 19', 'WebSockets · 16kHz PCM', 'Sarvam AI', 'Monaco Editor'],
    renderVisual: () => (
      <svg viewBox="0 0 360 320" fill="none" className="project-orb w-full max-w-sm" aria-hidden="true">
        <defs>
          <linearGradient id="edPrepAiWave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ae448" />
            <stop offset="55%" stopColor="#00bae2" />
            <stop offset="100%" stopColor="#abff84" />
          </linearGradient>
        </defs>
        <rect
          x="44"
          y="72"
          width="272"
          height="176"
          rx="88"
          fill="url(#edPrepAiWave)"
          opacity="0.92"
        />
        <rect x="116" y="136" width="12" height="48" rx="6" fill="#0e100f" opacity="0.38" />
        <rect x="142" y="114" width="12" height="92" rx="6" fill="#0e100f" opacity="0.48" />
        <rect x="168" y="100" width="12" height="120" rx="6" fill="#0e100f" opacity="0.58" />
        <rect x="194" y="120" width="12" height="80" rx="6" fill="#0e100f" opacity="0.48" />
        <rect x="220" y="140" width="12" height="40" rx="6" fill="#0e100f" opacity="0.38" />
      </svg>
    ),
  },
  {
    id: 'healtheye',
    category: 'health',
    label: 'HealthEye',
    accentText: 'text-pink',
    subhead: 'AI-powered nutrition & ocular intelligence.',
    body: 'An AI-powered nutrition intelligence platform that analyses what you eat and connects it to what you see — bridging the gap between diet, ocular health, and preventive wellness.',
    tags: ['Computer Vision', 'Nutrition ML', 'Mobile Health AI'],
    renderVisual: () => (
      <svg viewBox="0 0 360 320" fill="none" className="project-orb w-full max-w-sm" aria-hidden="true">
        <defs>
          <radialGradient id="edHealtheyeDome" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fec5fb" />
            <stop offset="55%" stopColor="#f100cb" />
            <stop offset="100%" stopColor="#00bae2" />
          </radialGradient>
        </defs>
        <path
          d="M180 34C268 34 328 96 322 178C316 260 250 294 172 288C94 282 38 228 42 152C46 76 92 34 180 34Z"
          fill="url(#edHealtheyeDome)"
        />
        <circle cx="180" cy="160" r="46" fill="#0e100f" opacity="0.22" />
      </svg>
    ),
  },
  {
    id: 'sigmap',
    category: 'defense',
    label: 'Sigmap',
    accentText: 'text-orangey',
    subhead: 'Passive RF signal fusion & through-wall detection.',
    body: 'A CNN+LSTM on-device model for passive RF signal fusion and through-wall human detection — running entirely on Android, no cloud required. Built for security and situational awareness applications.',
    tags: ['CNN + LSTM', 'RF Sensing', 'Android', 'TFLite'],
    renderVisual: () => (
      <svg viewBox="0 0 360 320" fill="none" className="project-orb w-full max-w-sm" aria-hidden="true">
        <defs>
          <linearGradient id="edSigmapWave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff8709" />
            <stop offset="60%" stopColor="#fec5fb" />
            <stop offset="100%" stopColor="#abff84" />
          </linearGradient>
        </defs>
        <rect
          x="38"
          y="64"
          width="284"
          height="192"
          rx="96"
          transform="rotate(-10 180 160)"
          fill="url(#edSigmapWave)"
        />
        <circle cx="180" cy="160" r="68" stroke="#0e100f" strokeWidth="2" opacity="0.28" />
        <circle cx="180" cy="160" r="34" stroke="#0e100f" strokeWidth="2" opacity="0.45" />
      </svg>
    ),
  },
  {
    id: 'wa-automate',
    category: 'automation',
    label: 'WA Automate',
    accentText: 'text-lilac',
    subhead: 'Intelligent conversational workflows at scale.',
    body: 'A robust WhatsApp automation platform that lets businesses and developers build intelligent conversational workflows, automate responses, and handle complex messaging logic at scale.',
    tags: ['WhatsApp API', 'NLP', 'Workflow Engine', 'Node.js'],
    renderVisual: () => (
      <svg viewBox="0 0 360 320" fill="none" className="project-orb w-full max-w-sm" aria-hidden="true">
        <defs>
          <radialGradient id="edWaBlob" cx="30%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#9d95ff" />
            <stop offset="65%" stopColor="#f100cb" />
            <stop offset="100%" stopColor="#fec5fb" />
          </radialGradient>
        </defs>
        <path
          d="M98 76C150 38 242 48 286 106C330 164 318 250 248 276C178 302 92 262 66 196C40 130 46 114 98 76Z"
          fill="url(#edWaBlob)"
        />
        <rect x="128" y="128" width="104" height="64" rx="32" fill="#0e100f" opacity="0.22" />
      </svg>
    ),
  },
  {
    id: 'project-05',
    category: 'stealth',
    label: 'Project 05',
    badge: 'Coming Soon',
    accentText: 'text-blue',
    subhead: 'Something new is taking shape in the lab.',
    body: "We're working on our next product — pushing further into intelligent systems and real-world impact. Stay tuned for our upcoming release.",
    tags: ['Stealth R&D', 'Edge Inference'],
    renderVisual: () => (
      <svg viewBox="0 0 360 320" fill="none" className="project-orb w-full max-w-sm" aria-hidden="true">
        <defs>
          <linearGradient id="edStealthOrb" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00bae2" />
            <stop offset="100%" stopColor="#0ae448" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="160" r="112" fill="url(#edStealthOrb)" opacity="0.9" />
        <circle cx="215" cy="130" r="42" fill="#dfffd1" opacity="0.35" />
      </svg>
    ),
  },
];

export default function ProjectsEditorial({ onSelectProject }) {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleRows =
    activeFilter === 'all'
      ? EDITORIAL_ROWS
      : EDITORIAL_ROWS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.project-row').forEach((row) => {
        gsap.fromTo(
          row,
          { y: 20, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              once: true,
            },
          }
        );

        const tags = row.querySelectorAll('.project-tag');
        if (tags.length) {
          gsap.fromTo(
            tags,
            { y: 8, opacity: 0, scale: 0.94 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.45,
              stagger: 0.05,
              ease: 'back.out(1.4)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: row,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }
      });

      gsap.utils.toArray('.project-orb-wrap').forEach((wrap, idx) => {
        gsap.fromTo(
          wrap,
          { y: idx % 2 === 0 ? 18 : -18 },
          {
            y: idx % 2 === 0 ? -18 : 18,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });

      gsap.utils.toArray('.project-orb').forEach((orb, idx) => {
        gsap.to(orb, {
          y: idx % 2 === 0 ? -10 : 10,
          rotation: idx % 2 === 0 ? 2.5 : -2.5,
          duration: 3.6 + idx * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => mm.revert();
  }, [activeFilter]);

  const handleSelect = (id) => {
    if (!onSelectProject) return;
    const match = projects.find((p) => p.id === id);
    if (match) onSelectProject(match);
  };

  return (
    <section id="projects" ref={sectionRef} className="pt-24 pb-8 bg-just-black scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="font-heading font-bold text-heading text-surface-cream">
            Our Projects
          </h2>
          <p className="font-body text-body-lg text-surface-cream max-w-prose">
            Five distinct products, one shared mission — turning hard problems into elegant intelligent systems.
          </p>
        </div>

        {/* Category Filter Pills (applied from ShowcaseGrid) */}
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter projects by discipline">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`rounded-pill border bg-transparent px-5 py-2.5 font-body text-body-sm transition-[border-color,color,opacity,transform] duration-state-change active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-surface-cream ${
                  isActive ? f.activeBorder : 'border-surface-25 text-surface-50 hover:text-surface-cream hover:border-surface-50'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {visibleRows.map((item, idx) => {
        const isReversed = idx % 2 === 1;
        return (
          <div key={item.id} className="project-row border-t border-surface-25 py-16 md:py-20">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className={`project-orb-wrap lg:col-span-5 flex items-center justify-center ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                {item.renderVisual()}
              </div>

              <div className={`lg:col-span-7 flex flex-col gap-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`font-subheading text-subheading font-bold ${item.accentText}`}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="inline-flex items-center rounded-pill border border-blue px-3 py-1 font-caption text-caption text-blue">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-heading-sm font-bold text-surface-cream">
                  {item.subhead}
                </h3>

                <p className="font-body text-body-lg text-surface-cream max-w-prose">
                  {item.body}
                </p>

                <div className="flex flex-wrap gap-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="project-tag inline-flex items-center rounded-lg border border-surface-25 px-4 py-2 font-caption text-caption text-surface-cream"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className="inline-flex items-center gap-3 rounded-pill border border-surface-cream bg-transparent px-6 py-3.5 font-body text-body font-semibold text-surface-cream transition-[opacity,transform] duration-state-change hover:opacity-80 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-surface-cream"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
