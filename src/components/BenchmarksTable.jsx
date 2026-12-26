import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { benchmarkMetrics } from '../data/projectsData';
import { Check, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function BenchmarksTable() {
  const cardRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(cardRef.current, {
        y: 20,
        opacity: 0,
        scale: 0.98,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          once: true,
        },
      });
      gsap.from('.bench-row', {
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.bench-pill', {
        scale: 0.9,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, cardRef);

    return () => mm.revert();
  }, []);

  return (
    <div ref={cardRef} className="bg-[#191919] border border-[#42433d] hover:border-[#00bae2]/60 transition-colors duration-150 rounded-lg p-6 lg:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#42433d]">
        <div>
          <h3 className="font-bold text-subheading text-[#fffce1]">
            Edge Inference vs. Cloud Computer Vision
          </h3>
          <p className="text-sm sm:text-base text-[#7c7c6f] mt-1.5 max-w-2xl">
            Why on-device RF signal processing outperforms standard cloud camera streaming for security and privacy.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#42433d] text-xs font-mono uppercase tracking-wider text-[#7c7c6f]">
              <th className="py-4 px-4">Evaluation Dimension</th>
              <th className="py-4 px-4 text-[#ff8709]">Legacy Cloud Vision</th>
              <th className="py-4 px-4 text-[#00bae2]">InsightShield On-Device Engine</th>
              <th className="py-4 px-4 text-[#0ae448]">Engineering Advantage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#42433d]">
            {benchmarkMetrics.map((item, idx) => (
              <tr key={idx} className="bench-row hover:bg-[#0e100f]/60 transition-colors duration-150">
                <td className="py-4 px-4 font-semibold text-[#fffce1]">
                  {item.category}
                </td>
                <td className="py-4 px-4 text-[#7c7c6f] font-mono text-xs">
                  <div className="flex items-center gap-1.5">
                    <X size={14} className="min-w-[14px] text-[#ff8709]" />
                    <span>{item.cloud}</span>
                  </div>
                </td>
                <td className="py-4 px-4 font-mono text-xs text-[#fffce1]">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Check size={14} className="min-w-[14px] text-[#0ae448]" />
                    <span>{item.insightShield}</span>
                  </div>
                </td>
                <td className="py-4 px-4 font-mono text-xs">
                  <span className="bench-pill px-3 py-1 rounded-[100px] bg-[#0ae448]/10 border border-[#0ae448]/40 text-[#0ae448] inline-block">
                    {item.advantage}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
