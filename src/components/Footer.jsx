import React from 'react';

const FOOTER_LINKS = [
  { label: 'Simulator', href: '#/simulator', route: 'simulator' },
  { label: 'Projects', href: '#projects', route: 'home', sectionId: 'projects' },
  { label: 'Benchmarks', href: '#benchmarks', route: 'home', sectionId: 'benchmarks' },
  { label: 'Contact', href: '#contact', route: 'home', sectionId: 'contact' },
];

export default function Footer({ onNavigate }) {
  const handleLinkClick = (e, link) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(link.route, link.sectionId);
    }
  };

  return (
    <footer className="bg-off-black border-t border-surface-25 pt-unit-32 pb-[max(2.5rem,env(safe-area-inset-bottom))] px-unit-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-unit-24">
        <div className="flex items-center gap-unit-12">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path
              d="M14 2L25 6.8V13.8C25 20.2 20.3 25.1 14 26.8C7.7 25.1 3 20.2 3 13.8V6.8L14 2Z"
              stroke="#0ae448"
              strokeWidth="1.75"
            />
            <circle cx="14" cy="14" r="4" fill="#abff84" />
          </svg>
          <span className="font-caption text-caption text-surface-50">
            © 2026 InsightShield Labs. All rights reserved.
          </span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-unit-24">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className="font-body text-body-sm text-surface-50 hover:text-surface-cream transition-colors duration-state-change py-unit-8"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
