import React, { useState } from 'react';
import { PEOPLE_TEAM, PRIZE_TIMELINE, STUDIO_IMAGES } from '../data/studioData';
import { PaginationSquares, StudioImage } from './CadWireframes';

export const PeopleSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(PEOPLE_TEAM[0].id);

  return (
    <div
      id="people"
      role="region"
      aria-labelledby="people-heading"
      className="border-b border-[#E0E0E0] bg-[#F4F4F4]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
        {/* Top Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#E0E0E0]">
          <div>
            <p className="font-mono-label text-[10px] tracking-[0.12em] uppercase text-[#666666] mb-2">
              STUDIO LEADERSHIP · LAM SP/W 56
            </p>
            <h2
              id="people-heading"
              className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]"
            >
              Principal Architect &amp; Practice Team
            </h2>
          </div>
          <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
            ARKITEK PRINSIPAL · WAN AZAMI BIN HAMZAH
          </span>
        </div>

        {/* Asymmetric Monograph Spread: Recognition Timeline + Principal Architect Portrait | Bio Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E0E0E0] bg-[#FFFFFF]">
          {/* Left Timeline Column */}
          <div className="lg:col-span-3 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E0E0E0] flex flex-col justify-between">
            <div>
              <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-2">
                PRACTICE RECORD
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#111111]">
                Recognition
              </h3>
            </div>

            <div className="mt-8 space-y-5">
              {PRIZE_TIMELINE.map((item) => (
                <div key={item.year + item.title} className="pt-3 border-t border-[#E0E0E0]">
                  <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666] block mb-0.5">
                    {item.year}
                  </span>
                  <p className="text-xs font-semibold text-[#111111] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#666666] leading-relaxed mt-0.5">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Center Principal Architect Portrait */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E0E0E0] bg-[#F4F4F4] flex flex-col">
            <div className="aspect-[3/4] w-full flex-1 overflow-hidden">
              <StudioImage
                src={STUDIO_IMAGES.motionPortrait}
                alt="Portrait of Principal Architect Ar. Wan Azami bin Hamzah"
                fallbackTitle="AR. WAN AZAMI BIN HAMZAH — PRINCIPAL ARCHITECT"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="px-5 py-3 border-t border-[#E0E0E0] bg-[#FFFFFF] flex items-center justify-between font-mono-label text-[10px] tracking-[0.08em] text-[#111111]">
              <span>PRINCIPAL ARCHITECT · AR. WAN AZAMI BIN HAMZAH</span>
              <PaginationSquares activeIndex={0} />
            </div>
          </div>

          {/* Right Leadership Overview & Practice Bio */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-[#FFFFFF]">
            <div className="space-y-6">
              <div className="inline-block bg-[#111111] text-[#FFFFFF] px-4 py-2 font-mono-label text-[11px] tracking-[0.1em] uppercase">
                PRINCIPAL ARCHITECT
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                Creating meaningful spaces. Shaping better environments.
              </h3>

              <p className="text-[13px] leading-[1.75] text-[#666666]">
                Founded by Principal Architect Ar. Wan Azami bin Hamzah, our architectural
                consultancy bridges structural restraint, civic clarity, and technical precision
                across museums, long-span concrete works, urban masterplans, and statutory
                developments.
              </p>

              <p className="text-[13px] leading-[1.75] text-[#666666]">
                Every commission is led directly from initial conceptual planning and feasibility
                studies through coordinated engineering documentation and authority approvals.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E0E0E0] flex items-center justify-between text-xs">
              <span className="font-mono-label text-[11px] uppercase text-[#111111]">
                ZURICH · TOKYO · SHAH ALAM
              </span>
              <a
                href="#project"
                className="font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111] pb-0.5 hover:opacity-65"
              >
                Selected Works
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Interactive Practice Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-x border-[#E0E0E0] divide-y md:divide-y-0 md:divide-x divide-[#E0E0E0] bg-[#FFFFFF]">
          {PEOPLE_TEAM.map((member) => {
            const isSelected = member.id === selectedId;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => setSelectedId(member.id)}
                className={`text-left p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111] ${
                  isSelected ? 'bg-[#FFFFFF]' : 'bg-[#F4F4F4]/60 hover:bg-[#FFFFFF]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
                    <span className="uppercase font-medium text-[#111111]">{member.role}</span>
                    <span>{member.office}</span>
                  </div>
                  <h4 className="font-editorial text-lg font-semibold text-[#111111] mb-1">
                    {member.name}
                  </h4>
                  <p className="font-mono-label text-[10px] tracking-[0.05em] text-[#666666] mb-3">
                    {member.credentials}
                  </p>
                  <p className="text-[12px] leading-[1.7] text-[#666666]">
                    {member.bio}
                  </p>
                </div>

                {(member.qualifications || member.registrations) && (
                  <div className="mt-4 pt-3 border-t border-[#E0E0E0] space-y-2 w-full">
                    {member.qualifications && (
                      <ul className="space-y-1">
                        {member.qualifications.map((deg) => (
                          <li
                            key={deg}
                            className="text-[11px] leading-[1.45] text-[#111111] flex items-start gap-2"
                          >
                            <span className="w-1 h-1 bg-[#111111] mt-1.5 shrink-0" />
                            <span>{deg}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {member.registrations && (
                      <div className="pt-2 border-t border-[#E0E0E0]/70 space-y-0.5 font-mono-label text-[10px] text-[#666666]">
                        {member.registrations.map((reg) => (
                          <p key={reg}>{reg}</p>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
