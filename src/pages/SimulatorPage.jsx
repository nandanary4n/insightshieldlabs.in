import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft } from 'lucide-react';
import RfRadarSimulator from '../components/RfRadarSimulator';
import ArchitectureInspector from '../components/ArchitectureInspector';

export default function SimulatorPage({ onBack }) {
  const pageRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.sim-enter', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-[#0e100f] min-h-[100dvh]">
      {/* Top Bar */}
      <div className="border-b border-[#42433d] py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sim-enter">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[100px] border border-[#42433d] bg-[#191919] text-[#fffce1] font-body text-sm font-medium hover:border-[#fffce1] active:scale-[0.97] transition-[border-color,background-color,color,transform] duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0ae448]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </button>
          </div>

          <div className="flex flex-col sm:items-end">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#fffce1] tracking-tight">
              RF Sensing &amp; Edge Inference
            </h1>
          </div>
        </div>
      </div>

      {/* RF Sensing Simulator */}
      <section className="py-16 border-b border-[#42433d] sim-enter">
        <div className="max-w-7xl mx-auto px-6">
          <RfRadarSimulator />
        </div>
      </section>

      {/* On-Device Inference Architecture */}
      <section className="py-16 border-b border-[#42433d] sim-enter">
        <div className="max-w-7xl mx-auto px-6">
          <ArchitectureInspector />
        </div>
      </section>
    </div>
  );
}
