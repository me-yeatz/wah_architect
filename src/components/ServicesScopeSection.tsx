import React, { useState } from 'react';
import {
  Compass,
  FileCheck2,
  Layers,
  Map,
  Network,
} from 'lucide-react';
import { CORE_SERVICES_SCOPE, CoreServiceScope } from '../data/studioData';

const SERVICE_ICONS: Record<
  CoreServiceScope['letter'],
  React.FC<{ className?: string; strokeWidth?: number }>
> = {
  A: Compass,
  B: Map,
  C: FileCheck2,
  D: Layers,
  E: Network,
};

export const ServicesScopeSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | CoreServiceScope['letter']>('ALL');

  const maxItems = Math.max(...CORE_SERVICES_SCOPE.map((s) => s.items.length));
  const visibleServices =
    selectedFilter === 'ALL'
      ? CORE_SERVICES_SCOPE
      : CORE_SERVICES_SCOPE.filter((s) => s.letter === selectedFilter);

  return (
    <div>
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E0E0E0]">
        <div className="max-w-2xl">
          <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-2">
            04. OUR CORE SERVICES
          </p>
          <h2
            id="services-heading"
            className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Comprehensive Architectural Consultancy
          </h2>
          <p className="text-[13px] leading-[1.75] text-[#666666]">
            We provide architectural consultancy services covering various stages of the
            development process, from initial project assessment to statutory approvals and
            construction-related documentation.
          </p>
        </div>

        {/* Filter Controls */}
        <div
          className="flex flex-wrap border border-[#E0E0E0] bg-[#FFFFFF] self-start lg:self-auto"
          role="group"
          aria-label="Filter core services"
        >
          <button
            type="button"
            onClick={() => setSelectedFilter('ALL')}
            className={`px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
              selectedFilter === 'ALL'
                ? 'bg-[#111111] text-[#FFFFFF]'
                : 'text-[#666666] hover:text-[#111111] hover:bg-[#F4F4F4]'
            }`}
          >
            ALL (A–E)
          </button>
          {CORE_SERVICES_SCOPE.map((svc) => (
            <button
              key={svc.letter}
              type="button"
              onClick={() => setSelectedFilter(svc.letter)}
              className={`px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] uppercase border-l border-[#E0E0E0] transition-colors cursor-pointer whitespace-nowrap ${
                selectedFilter === svc.letter
                  ? 'bg-[#111111] text-[#FFFFFF]'
                  : 'text-[#666666] hover:text-[#111111] hover:bg-[#F4F4F4]'
              }`}
            >
              {svc.letter}.
            </button>
          ))}
        </div>
      </div>

      {/* Graphic & Typographic Scope Spectrum Diagram */}
      <div className="py-10 border-b border-[#E0E0E0]">
        <div className="flex items-center justify-between mb-6">
          <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
            SCOPE ARCHITECTURE GRAPH · DELIVERABLE DENSITY ACROSS PRACTICE DIVISIONS
          </p>
          <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666] hidden sm:inline">
            46 TOTAL CONSULTANCY DELIVERABLES
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CORE_SERVICES_SCOPE.map((svc) => {
            const Icon = SERVICE_ICONS[svc.letter];
            const ratioPct = Math.round((svc.items.length / maxItems) * 100);
            const isSelected = selectedFilter === svc.letter;
            const isActive = selectedFilter === 'ALL' || isSelected;

            return (
              <button
                key={svc.id}
                type="button"
                onClick={() =>
                  setSelectedFilter(isSelected ? 'ALL' : svc.letter)
                }
                className={`text-left p-5 border border-[#E0E0E0] flex flex-col justify-between transition-opacity duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111] ${
                  isSelected
                    ? 'bg-[#141414] text-[#FFFFFF] border-[#141414]'
                    : isActive
                    ? 'bg-[#F4F4F4] text-[#111111] hover:border-[#111111]'
                    : 'bg-[#F4F4F4] text-[#111111] opacity-45 hover:opacity-85'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`w-8 h-8 border flex items-center justify-center ${
                        isSelected
                          ? 'border-white/25 text-[#FFFFFF]'
                          : 'border-[#E0E0E0] bg-[#FFFFFF] text-[#111111]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.4} />
                    </span>
                    <span
                      className={`font-mono-label text-[10px] tracking-[0.08em] ${
                        isSelected ? 'text-white/70' : 'text-[#666666]'
                      }`}
                    >
                      {svc.letter}. / {svc.items.length.toString().padStart(2, '0')}
                    </span>
                  </div>

                  <p
                    className={`font-mono-label text-[9px] tracking-[0.08em] uppercase mb-1.5 ${
                      isSelected ? 'text-white/60' : 'text-[#666666]'
                    }`}
                  >
                    {svc.stage}
                  </p>
                  <h3 className="font-editorial text-sm font-semibold leading-snug mb-5">
                    {svc.title}
                  </h3>
                </div>

                {/* Proportional Monochrome Scope Bar Graphic */}
                <div className="space-y-2 pt-3 border-t border-current/15">
                  <div
                    className={`w-full h-1.5 ${
                      isSelected ? 'bg-white/20' : 'bg-[#E0E0E0]'
                    }`}
                  >
                    <div
                      style={{ width: `${ratioPct}%` }}
                      className={`h-full ${
                        isSelected ? 'bg-[#FFFFFF]' : 'bg-[#111111]'
                      }`}
                    />
                  </div>
                  <div className="flex items-center justify-between font-mono-label text-[9px] tracking-[0.06em]">
                    <span className="opacity-70">{svc.cadTag}</span>
                    <span>{ratioPct}%</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Typographic Scope Ledger (A through E) */}
      <div className="divide-y divide-[#E0E0E0] border-b border-[#E0E0E0]">
        {visibleServices.map((svc) => {
          const Icon = SERVICE_ICONS[svc.letter];
          return (
            <article
              key={svc.id}
              className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Left Summary Column */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-9 h-9 border border-[#E0E0E0] bg-[#F4F4F4] flex items-center justify-center text-[#111111] shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.4} />
                  </span>
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
                      {svc.stage}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#111111]">
                      {svc.letter}. {svc.title}
                    </h3>
                  </div>
                </div>

                <div className="w-6 h-[1px] bg-[#111111]" />

                <p className="text-[13px] leading-[1.75] text-[#666666] max-w-md">
                  {svc.description}
                </p>

                <div className="pt-2 flex items-center gap-4 font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
                  <span className="text-[#111111] font-medium">
                    {svc.items.length.toString().padStart(2, '0')} SCOPE ITEMS
                  </span>
                  <span>/</span>
                  <span>{svc.cadTag}</span>
                </div>
              </div>

              {/* Right Scope Items Typographic Grid */}
              <div className="lg:col-span-7">
                <p className="font-mono-label text-[10px] font-medium uppercase tracking-[0.08em] text-[#666666] mb-4">
                  {svc.scopeHeading}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[#E0E0E0] pt-4">
                  {svc.items.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-1.5 border-b border-[#E0E0E0] text-[12px] sm:text-[13px] leading-[1.6] text-[#111111]"
                    >
                      <span className="font-mono-label text-[10px] text-[#666666] pt-0.5 shrink-0">
                        {(idx + 1).toString().padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
