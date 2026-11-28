import React, { useState } from 'react';
import { DELIVERY_PHASES } from '../data/studioData';

export const ProcessGantt: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(DELIVERY_PHASES[0].id);
  const activePhase =
    DELIVERY_PHASES.find((p) => p.id === selectedId) || DELIVERY_PHASES[0];

  const months = ['M01', 'M03', 'M06', 'M09', 'M12', 'M15', 'M18'];

  return (
    <div className="mt-16 pt-12 border-t border-[#E0E0E0]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-2">
            SCHEDULE &amp; COORDINATION
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
            Project Delivery Phases
          </h3>
        </div>
        <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
          SELECT PHASE TO INSPECT DELIVERABLES
        </span>
      </div>

      <div className="border border-[#E0E0E0] bg-[#F4F4F4]">
        {/* Scale Header */}
        <div className="grid grid-cols-12 border-b border-[#E0E0E0] bg-[#FFFFFF]">
          <div className="col-span-12 md:col-span-4 px-5 py-3 border-b md:border-b-0 md:border-r border-[#E0E0E0] font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666]">
            STAGE
          </div>
          <div className="col-span-12 md:col-span-8 px-5 py-3 flex items-center justify-between font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
            {months.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-[#E0E0E0]">
          {DELIVERY_PHASES.map((item) => {
            const isSelected = item.id === activePhase.id;
            const leftPct = ((item.startCol - 1) / 18) * 100;
            const widthPct = (item.spanCols / 18) * 100;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left grid grid-cols-12 items-center transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#FFFFFF]' : 'hover:bg-[#FFFFFF]/60'
                }`}
              >
                <div className="col-span-12 md:col-span-4 px-5 py-4 md:border-r border-[#E0E0E0] flex items-center justify-between gap-2">
                  <div>
                    <span className="font-mono-label text-[10px] text-[#666666] block">
                      {item.code} · {item.durationLabel}
                    </span>
                    <span className="font-editorial text-sm font-medium text-[#111111]">
                      {item.phase}
                    </span>
                  </div>
                  {isSelected && (
                    <span className="font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#111111]">
                      ACTIVE
                    </span>
                  )}
                </div>

                <div className="col-span-12 md:col-span-8 px-5 py-4">
                  <div className="w-full h-7 bg-[#E0E0E0] relative flex items-center">
                    <div
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                      className={`absolute top-0 bottom-0 flex items-center justify-between px-2.5 ${
                        isSelected ? 'bg-[#111111]' : 'bg-[#666666]'
                      }`}
                    >
                      <span className="font-mono-label text-[10px] text-[#FFFFFF] truncate">
                        {item.durationLabel}
                      </span>
                      <span className="w-1.5 h-1.5 bg-[#FFFFFF] shrink-0" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail */}
        <div className="border-t border-[#E0E0E0] bg-[#141414] text-[#FFFFFF] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#9A9A9A] block mb-2">
              {activePhase.code} · {activePhase.milestone}
            </span>
            <h4 className="font-editorial text-xl font-semibold mb-2">{activePhase.phase}</h4>
            <p className="text-[13px] leading-[1.7] text-[#CCCCCC] max-w-xl">
              {activePhase.description}
            </p>
          </div>
          <div className="lg:col-span-5 lg:border-l border-white/20 lg:pl-6">
            <p className="font-mono-label text-[10px] tracking-[0.08em] text-[#9A9A9A] mb-3">
              KEY DELIVERABLES
            </p>
            <ul className="space-y-1.5">
              {activePhase.cadOutputs.map((out, idx) => (
                <li key={out} className="text-[12px] text-[#FFFFFF] flex items-center gap-3">
                  <span className="font-mono-label text-[10px] text-[#9A9A9A]">
                    0{idx + 1}
                  </span>
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
