import React, { useEffect, useState } from 'react';
import { X, Cpu, Shield, Activity, Radio, MessageSquare, Mic } from 'lucide-react';

const ICON_MAP = {
  Mic: Mic,
  Radio: Radio,
  Activity: Activity,
  MessageSquare: MessageSquare,
  Shield: Shield
};

const DISCIPLINE_ACCENTS = {
  'prep-ai': '#0ae448',    // Shockingly Green
  healtheye: '#fec5fb',    // Pink
  sigmap: '#ff8709',       // Orangey
  'wa-automate': '#9d95ff', // Lilac
  'project-05': '#00bae2'  // Blue
};

export default function ProjectDrawer({ project, onClose }) {
  const [entered, setEntered] = useState(false);

  // Smooth ease-out entrance
  useEffect(() => {
    if (!project) {
      setEntered(false);
      return;
    }
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, [project]);

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const IconComponent = ICON_MAP[project.icon] || Shield;
  const accent = DISCIPLINE_ACCENTS[project.id] || '#00bae2';

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-[#0e100f]/80 backdrop-blur-sm transition-opacity duration-200 ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Click outside to close backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Container */}
      <div
        style={{
          transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
          transform: entered ? 'translateX(0)' : 'translateX(100%)',
          touchAction: 'pan-y'
        }}
        className="relative w-full max-w-2xl bg-[#0e100f] border-l border-[#42433d] h-[100dvh] overflow-y-auto p-6 sm:p-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] z-10 flex flex-col justify-between transition-transform duration-300"
      >
        <div>
          {/* Header Row */}
          <div className="flex items-center justify-between pb-6 border-b border-[#42433d] mb-8">
            <div className="flex items-center gap-3.5">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center border"
                style={{
                  backgroundColor: `${accent}14`,
                  borderColor: `${accent}50`,
                  color: accent
                }}
              >
                <IconComponent size={22} />
              </div>
              <div>
                <div
                  className="font-mono text-xs uppercase tracking-wider"
                  style={{ color: accent }}
                >
                  PROJECT {project.number} // {project.tag}
                </div>
                <h2 className="font-semibold text-2xl sm:text-3xl text-[#fffce1] tracking-tight">
                  {project.title}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#191919] border border-[#42433d] text-[#7c7c6f] hover:text-[#fffce1] hover:border-[#fffce1] active:scale-[0.97] transition-[color,border-color,transform] duration-150 flex items-center justify-center"
              aria-label="Close Drawer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Subtitle / Headline */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg text-[#fffce1] mb-2">
              {project.headline}
            </h3>
            <p className="text-sm sm:text-base text-[#7c7c6f] leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-8">
            {project.highlights.map((h, i) => (
              <div key={i} className="p-3 rounded-lg bg-[#191919] border border-[#42433d]">
                <div className="font-mono text-[10px] text-[#7c7c6f] uppercase">{h.label}</div>
                <div className="font-semibold text-sm text-[#fffce1] mt-1">{h.value}</div>
              </div>
            ))}
          </div>

          {/* Deep Dive Section: Problem & Solution */}
          <div className="space-y-4 mb-8">
            <div className="p-5 rounded-lg bg-[#191919] border border-[#42433d]">
              <div className="font-mono text-xs text-[#ff8709] uppercase tracking-wider mb-2 font-bold">
                The Core Engineering Problem
              </div>
              <p className="text-sm text-[#fffce1]/85 leading-relaxed">
                {project.deepDive.problem}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#191919] border border-[#42433d]">
              <div className="font-mono text-xs text-[#0ae448] uppercase tracking-wider mb-2 font-bold">
                The InsightShield Architecture
              </div>
              <p className="text-sm text-[#fffce1]/85 leading-relaxed">
                {project.deepDive.solution}
              </p>
            </div>
          </div>

          {/* Pipeline Step Breakdown */}
          <div className="mb-8">
            <h4 className="font-semibold text-base text-[#fffce1] uppercase tracking-wider mb-4 flex items-center gap-2">
              <Cpu size={16} style={{ color: accent }} />
              <span>Inference Pipeline Breakdown</span>
            </h4>
            <div className="space-y-2.5 text-sm">
              {project.deepDive.pipelineSteps.map((step, idx) => (
                <div key={idx} className="p-3.5 rounded-lg bg-[#191919] border border-[#42433d] flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full border font-mono text-[11px] flex items-center justify-center font-bold mt-0.5 min-w-[20px]"
                    style={{
                      borderColor: `${accent}60`,
                      color: accent,
                      backgroundColor: `${accent}14`
                    }}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-[#fffce1] text-xs sm:text-sm">{step.step}</div>
                    <div className="text-xs text-[#7c7c6f] mt-1 leading-relaxed">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mathematical Modeling Foundation */}
          <div className="p-5 rounded-lg bg-[#191919] border border-[#42433d] mb-8 font-mono">
            <div className="text-xs uppercase tracking-wider mb-2" style={{ color: accent }}>
              Mathematical Formulation
            </div>
            <div className="text-sm sm:text-base font-bold text-[#fffce1] bg-[#0e100f] p-3.5 rounded-lg border border-[#42433d] overflow-x-auto text-center my-3">
              {project.deepDive.mathFormula}
            </div>
            <p className="text-xs text-[#7c7c6f] leading-relaxed">
              {project.deepDive.formulaExplanation}
            </p>
          </div>

          {/* Technologies Used */}
          <div className="mb-8">
            <div className="font-mono text-xs text-[#7c7c6f] uppercase tracking-wider mb-3">
              Core Stack & Tooling
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-[100px] bg-[#191919] border border-[#42433d] text-[#fffce1]/85 font-mono text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions inside drawer */}
        <div className="pt-6 border-t border-[#42433d] flex items-center justify-between">
          <div className="font-mono text-xs text-[#7c7c6f]">
            Status: <span className="text-[#0ae448] font-bold">{project.status}</span>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-[100px] border border-[#fffce1] text-[#fffce1] hover:bg-[#fffce1] hover:text-[#0e100f] active:scale-[0.97] transition-[background-color,color,transform] duration-150 font-medium text-xs tracking-wider uppercase"
          >
            Close Whitepaper
          </button>
        </div>
      </div>
    </div>
  );
}
