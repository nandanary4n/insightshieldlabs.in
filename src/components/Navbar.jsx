import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Simulator', href: '#/simulator', route: 'simulator', hoverClass: 'hover:text-shockingly-green' },
  { label: 'Projects', href: '#projects', route: 'home', sectionId: 'projects', hoverClass: 'hover:text-pink' },
  { label: 'Benchmarks', href: '#benchmarks', route: 'home', sectionId: 'benchmarks', hoverClass: 'hover:text-lilac' },
  { label: 'Contact', href: '#contact', route: 'home', sectionId: 'contact', hoverClass: 'hover:text-blue' },
];

export default function Navbar({ onNavigate, currentRoute = 'home' }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, item) => {
    setMobileOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item.route, item.sectionId);
    }
  };

  const handleHomeClick = (e, sectionId) => {
    setMobileOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home', sectionId);
    }
  };

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="w-full border-b border-surface-25 bg-just-black pt-[max(0.75rem,env(safe-area-inset-top))] pb-unit-12 px-unit-24 text-center">
        <p className="font-caption text-caption text-surface-cream">
          InsightShield Labs — Engineering real-time AI platforms &amp; on-device systems for EdTech, health, defense &amp; automation.
          <a
            href="#projects"
            onClick={(e) => handleHomeClick(e, 'projects')}
            className="text-shockingly-green underline underline-offset-4 ml-unit-8 hover:text-light-green transition-colors duration-state-change"
          >
            Explore active projects
          </a>
        </p>
      </div>

      {/* Primary Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-surface-25 bg-just-black/90 backdrop-blur-md pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-unit-24 py-3 sm:py-unit-20 flex items-center justify-between gap-3 sm:gap-unit-24">
          <a
            href="#/"
            onClick={(e) => handleHomeClick(e)}
            className="inline-flex items-center gap-2.5 sm:gap-unit-12 shrink-0 text-surface-cream hover-fade transition-opacity duration-state-change"
          >
            <svg width="24" height="24" className="sm:w-7 sm:h-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M14 2L25 6.8V13.8C25 20.2 20.3 25.1 14 26.8C7.7 25.1 3 20.2 3 13.8V6.8L14 2Z"
                stroke="#0ae448"
                strokeWidth="1.75"
              />
              <circle cx="14" cy="14" r="4" fill="#abff84" />
            </svg>
            <span className="font-body text-body-sm sm:text-body font-semibold tracking-tight whitespace-nowrap">
              InsightShield Labs
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-unit-24">
            {NAV_LINKS.map((item) => {
              const isActive = item.route === 'simulator' && currentRoute === 'simulator';
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-body text-body-sm ${
                    isActive ? 'text-shockingly-green' : 'text-surface-cream'
                  } ${item.hoverClass} transition-colors duration-state-change py-unit-8`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-unit-12 shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleHomeClick(e, 'contact')}
              className="cta-gradient-stroke btn-press hover-fade inline-flex items-center justify-center rounded-pill shrink-0 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-shockingly-green"
            >
              <span className="inline-flex items-center justify-center rounded-pill bg-just-black px-3.5 py-2 sm:px-unit-24 sm:py-unit-12 font-body text-caption sm:text-body-sm font-semibold text-surface-cream whitespace-nowrap">
                Get in Touch
              </span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-surface-25 p-unit-8 text-surface-cream btn-press active:scale-[0.97]"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden border-t border-surface-25 bg-off-black px-unit-24 py-unit-16 flex flex-col gap-unit-12"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.route === 'simulator' && currentRoute === 'simulator';
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-body text-body-sm ${
                    isActive ? 'text-shockingly-green' : 'text-surface-cream'
                  } ${item.hoverClass} transition-colors duration-state-change py-unit-8`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
}
