import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsEditorial from './components/ProjectsEditorial';
import BenchmarksTable from './components/BenchmarksTable';
import Footer from './components/Footer';
import ProjectDrawer from './components/ProjectDrawer';
import SimulatorPage from './pages/SimulatorPage';

gsap.registerPlugin(ScrollTrigger);

const TECH_STACK = [
  'React 19 / TypeScript',
  'Node.js / Express / ws',
  'Sarvam AI (105B · Saaras)',
  'Web Audio API (16kHz PCM)',
  'Monaco Editor',
  'Supabase',
  'PyTorch',
  'TensorFlow Lite (INT8)',
  'Qualcomm Hexagon NPU',
  'CNN + Bi-LSTM',
  'WiFi 6 CSI',
  'Android NNAPI',
  'Kotlin / C++ Neon',
  'FastAPI',
  'GSAP + ScrollTrigger',
];

const TECH_PILL_HOVERS = [
  'hover:border-[#0ae448] hover:text-[#0ae448]',
  'hover:border-[#fec5fb] hover:text-[#fec5fb]',
  'hover:border-[#ff8709] hover:text-[#ff8709]',
  'hover:border-[#9d95ff] hover:text-[#9d95ff]',
  'hover:border-[#00bae2] hover:text-[#00bae2]',
];

const getRouteFromHash = () =>
  window.location.hash === '#/simulator' ? 'simulator' : 'home';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [route, setRoute] = useState(getRouteFromHash);
  const appRef = useRef(null);

  useEffect(() => {
    if (route !== 'home') return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.scroll-progress-bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: appRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        }
      );

      gsap.fromTo(
        '.tech-pill',
        { y: 12, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.04,
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#tech-stack',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.contact-reveal',
        { y: 18, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, appRef);

    return () => mm.revert();
  }, [route]);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = getRouteFromHash();
      setRoute(nextRoute);
      if (nextRoute === 'simulator') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navigateTo = (target, sectionId) => {
    if (target === 'simulator') {
      window.location.hash = '#/simulator';
      setRoute('simulator');
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    window.location.hash = sectionId ? `#${sectionId}` : '#/';
    setRoute('home');
    if (sectionId) {
      setTimeout(() => scrollToSection(sectionId), 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <div ref={appRef} className="min-h-screen bg-[#0e100f] text-[#fffce1] relative selection:bg-[#0ae448] selection:text-[#0e100f]">
      {route === 'home' && (
        <div
          aria-hidden="true"
          className="scroll-progress-bar fixed top-0 left-0 right-0 h-[2px] z-50 origin-left scale-x-0 bg-gradient-to-r from-[#0ae448] via-[#00bae2] to-[#fec5fb] pointer-events-none"
        />
      )}
      <Navbar onNavigate={navigateTo} />

      <main>
        {route === 'simulator' ? (
          <SimulatorPage onBack={() => navigateTo('home')} />
        ) : (
          <>
            <HeroSection
              onExploreProjects={() => scrollToSection('projects')}
              onOpenDemo={() => navigateTo('simulator')}
            />

            <AboutSection />

            <ProjectsEditorial onSelectProject={setSelectedProject} />

            {/* Empirical Benchmarks */}
            <section id="benchmarks" className="py-20 border-b border-[#42433d] scroll-mt-24">
              <div className="max-w-7xl mx-auto px-6">
                <BenchmarksTable />
              </div>
            </section>

            {/* Tech Stack Pill Strip */}
            <section id="tech-stack" className="py-20 border-b border-[#42433d] scroll-mt-24">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                  <div>
                    <h2 className="font-bold text-heading-sm text-[#fffce1]">
                      Engineered for Real-Time &amp; Edge Systems
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#7c7c6f] max-w-md">
                    Full-stack WebSocket voice &amp; interview AI pipelines alongside quantized neural models compiled for mobile DSPs.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {TECH_STACK.map((item, idx) => (
                    <span
                      key={item}
                      className={`tech-pill px-4 py-2 rounded-[100px] bg-[#191919] border border-[#42433d] font-mono text-xs sm:text-sm text-[#fffce1] transition-[border-color,color,transform] duration-150 active:scale-[0.97] ${TECH_PILL_HOVERS[idx % TECH_PILL_HOVERS.length]}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Get in Touch */}
            <section id="contact" className="py-24 scroll-mt-24">
              <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="contact-reveal font-bold text-heading text-[#fffce1] mb-5">
                  Let&apos;s Build Together
                </h2>
                <p className="contact-reveal text-body-lg text-[#7c7c6f] max-w-xl mx-auto mb-10">
                  Exploring EdTech &amp; AI voice platforms, healthcare, defense, or enterprise automation deployments? Reach the engineering team directly.
                </p>

                <div className="contact-reveal inline-flex justify-center">
                  <a
                    href="mailto:founder@insightshieldlabs.in"
                    className="cta-gradient-stroke rounded-[100px] inline-block btn-press"
                  >
                    <span className="flex items-center gap-2.5 px-8 py-3.5 rounded-[100px] bg-[#0e100f] text-[#fffce1] font-medium text-sm sm:text-base hover:bg-[#191919] transition-colors duration-150">
                      <Mail size={16} className="text-[#0ae448]" />
                      <span>founder@insightshieldlabs.in</span>
                    </span>
                  </a>
                </div>

                <div className="font-mono text-xs text-[#7c7c6f] mt-6">
                  Bangalore, India · Air-Gapped &amp; Privacy-First Engineering
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      {selectedProject && (
        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
