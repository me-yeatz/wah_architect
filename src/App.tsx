import React, { useState } from 'react';
import { ArrowUpRight, Check, Copyright, Mail, MapPin, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SelectedWorksSpreads } from './components/SelectedWorksSpreads';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ServicesScopeSection } from './components/ServicesScopeSection';
import { ProcessGantt } from './components/ProcessGantt';
import { PeopleSection } from './components/PeopleSection';
import { TermsModal } from './components/TermsModal';
import { PaginationSquares, StudioImage } from './components/CadWireframes';
import {
  ARCHI_PRINCIPLES,
  ARCHIVE_BENTO_ITEMS,
  DIRECTORY_INDEX,
  MONOGRAPH_IMAGES,
  MONOGRAPH_PROJECTS,
  MonographProject,
  TypologyCategory,
} from './data/monographData';
import {
  MISSION_STATEMENTS,
  PHILOSOPHY_PRINCIPLES,
} from './data/studioData';

export function App() {
  const [activeTypology, setActiveTypology] = useState<TypologyCategory>('All');
  const [selectedProject, setSelectedProject] = useState<MonographProject | null>(null);
  const [termsOpen, setTermsOpen] = useState(false);

  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquirySubject, setInquirySubject] = useState('Architectural Consultancy');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleDirectoryClick = (filterValue: TypologyCategory, targetSection: string) => {
    setActiveTypology(filterValue);
    const el = document.getElementById(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenProjectById = (projectId: string) => {
    const found = MONOGRAPH_PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryEmail.trim() || !inquiryMessage.trim()) return;
    setInquirySent(true);
  };

  return (
    <div id="home" className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <ScrollProgressBar />
      <Navbar />

      <main>
        {/* 1. HERO SECTION — 45% / 55% Swiss Website Split-Screen */}
        <section
          aria-label="Practice Overview Hero"
          className="border-b border-[#E0E0E0] bg-[#FFFFFF]"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] items-stretch">
            {/* Left Column (45%) */}
            <div className="px-6 sm:px-10 lg:px-12 py-12 sm:py-16 lg:py-20 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E0E0E0] bg-[#FFFFFF]">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-label text-[10px] tracking-[0.12em] uppercase text-[#666666]">
                  LAM SP/W 56 · ARCHITECTURAL PRACTICE
                </span>
                <PaginationSquares activeIndex={0} />
              </div>

              <div className="my-10 lg:my-14">
                <h1
                  className="font-editorial text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold tracking-[-0.03em] leading-[0.98] uppercase text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="block">WAN AZAMI</span>
                  <span className="block">HAMZAH ARCHITECT</span>
                </h1>

                <p className="mt-6 text-sm sm:text-base font-medium text-[#111111]">
                  Creating meaningful spaces. Shaping better environments.
                </p>

                <p className="mt-2 font-mono-label text-[11px] leading-[1.7] tracking-[0.06em] uppercase text-[#666666] max-w-md">
                  SWISS-JAPANESE PRACTICE — CIVIC MUSEUMS, LONG-SPAN CONCRETE &amp; URBAN MASTERPLANS
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#project"
                    className="inline-flex items-center gap-2 bg-[#111111] text-[#FFFFFF] px-5 py-2.5 text-xs font-medium tracking-[0.04em] hover:opacity-85 transition-opacity whitespace-nowrap"
                  >
                    <span>Explore Projects</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 border border-[#E0E0E0] bg-[#F4F4F4] text-[#111111] hover:border-[#111111] px-5 py-2.5 text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap"
                  >
                    <span>Our Services</span>
                  </a>
                </div>
              </div>

              {/* Minimalist Geometric Discipline Badges */}
              <div className="pt-8 border-t border-[#E0E0E0] grid grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 border border-[#E0E0E0] bg-[#F4F4F4] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                      <rect x="4" y="6" width="16" height="12" stroke="#111111" strokeWidth="1.4" />
                      <line x1="12" y1="6" x2="12" y2="18" stroke="#111111" strokeWidth="1.2" />
                    </svg>
                  </span>
                  <span className="font-mono-label text-[10px] leading-tight uppercase text-[#111111]">
                    Civic
                    <br />
                    Museums
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 border border-[#E0E0E0] bg-[#F4F4F4] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                      <path d="M3 17C6 9 18 9 21 17" stroke="#111111" strokeWidth="1.4" />
                      <line x1="3" y1="17" x2="21" y2="17" stroke="#111111" strokeWidth="1.2" />
                    </svg>
                  </span>
                  <span className="font-mono-label text-[10px] leading-tight uppercase text-[#111111]">
                    Long-Span
                    <br />
                    Concrete
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 border border-[#E0E0E0] bg-[#F4F4F4] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                      <rect x="4" y="4" width="7" height="7" stroke="#111111" strokeWidth="1.3" />
                      <rect x="13" y="4" width="7" height="7" stroke="#111111" strokeWidth="1.3" />
                      <rect x="4" y="13" width="16" height="7" stroke="#111111" strokeWidth="1.3" />
                    </svg>
                  </span>
                  <span className="font-mono-label text-[10px] leading-tight uppercase text-[#111111]">
                    Urban
                    <br />
                    Masterplans
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column (55%): Edge-to-Edge Long-Span Concrete Bridge Photograph */}
            <div className="bg-[#F4F4F4] min-h-[380px] lg:min-h-[600px] overflow-hidden group">
              <StudioImage
                src={MONOGRAPH_IMAGES.heroBridge}
                alt="High-contrast black-and-white photograph of a sweeping long-span concrete civic bridge over calm water"
                fallbackTitle="LONG-SPAN CONCRETE VIADUCT"
                className="w-full h-full object-cover mono-plate"
              />
            </div>
          </div>
        </section>

        {/* 2. PRACTICE DIRECTORY (40% / 60% Asymmetric Split) */}
        <section
          aria-labelledby="practice-index-heading"
          className="border-b border-[#E0E0E0] bg-[#FFFFFF]"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[40%_60%] items-stretch">
            <div className="min-h-[420px] lg:min-h-[540px] border-b lg:border-b-0 lg:border-r border-[#E0E0E0] bg-[#141414] overflow-hidden group">
              <StudioImage
                src={MONOGRAPH_IMAGES.directorPortrait}
                alt="Monochrome architectural portrait of Wan Azami Hamzah — Architect Director seated on board-formed concrete stairs"
                fallbackTitle="WAN AZAMI HAMZAH — ARCHITECT | DIRECTOR"
                className="w-full h-full object-cover object-top mono-plate"
              />
            </div>

            <div className="bg-[#F4F4F4] p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
                <div>
                  <p className="font-mono-label text-[10px] tracking-[0.12em] uppercase text-[#666666] mb-2">
                    PRACTICE DISCIPLINES
                  </p>
                  <h2
                    id="practice-index-heading"
                    className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]"
                  >
                    Wan Azami Hamzah Architect
                  </h2>
                </div>
                <span className="font-mono-label text-[11px] tracking-[0.08em] text-[#666666]">
                  ZURICH / TOKYO / KUALA LUMPUR
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
                {DIRECTORY_INDEX.map((item) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => handleDirectoryClick(item.filterValue, item.targetSection)}
                    className="group text-left pt-5 border-t border-[#111111] flex flex-col justify-between transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <span className="font-mono-label text-xs font-medium text-[#111111]">
                          {item.number}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#666666] group-hover:text-[#111111] transition-colors" />
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-[#111111] mb-2 group-hover:underline underline-offset-4">
                        {item.title}
                      </h3>
                      <p className="text-[13px] leading-[1.65] text-[#666666]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROJECT SECTION (#project) — Selected Works Spreads + Full Dark-Mode Archive */}
        <div id="project">
          <SelectedWorksSpreads
            activeTypology={activeTypology}
            onTypologyChange={setActiveTypology}
            onOpenProject={setSelectedProject}
          />

          <section
            id="portfolio-archive"
            aria-labelledby="portfolio-archive-heading"
            className="bg-[#141414] text-[#FFFFFF] border-b border-[#2A2A2A]"
          >
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-4 space-y-8">
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-3">
                      FULL ARCHIVE INDEX · 2011–2026
                    </p>
                    <h2
                      id="portfolio-archive-heading"
                      className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#FFFFFF]"
                    >
                      Project Archive
                    </h2>
                  </div>

                  <p className="text-[13px] leading-[1.8] text-[#B8B8B8]">
                    Select any built work or monograph study to inspect its structural drawings,
                    spatial schedule, and engineering specifications.
                  </p>

                  <div className="border-t border-white/20 divide-y divide-white/15">
                    {MONOGRAPH_PROJECTS.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="w-full py-3 flex items-center justify-between gap-4 text-left hover:opacity-70 transition-opacity cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="font-mono-label text-[11px] text-[#9A9A9A] mr-3">
                            {proj.indexCode}
                          </span>
                          <span className="text-xs font-medium text-[#FFFFFF] truncate">
                            {proj.name}
                          </span>
                        </div>
                        <span className="font-mono-label text-[10px] text-[#9A9A9A] shrink-0">
                          {proj.year}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {ARCHIVE_BENTO_ITEMS.map((tile) => (
                      <button
                        key={tile.id}
                        type="button"
                        onClick={() => handleOpenProjectById(tile.projectId)}
                        className={`group relative overflow-hidden border border-white/15 bg-[#1C1C1C] text-left cursor-pointer ${tile.spanClass}`}
                      >
                        <StudioImage
                          src={tile.image}
                          alt={tile.alt}
                          fallbackTitle={tile.title}
                          className="w-full h-full object-cover mono-plate"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between gap-3">
                          <div>
                            <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-white/75">
                              {tile.indexCode} · {tile.typology}
                            </p>
                            <p className="text-sm font-semibold text-[#FFFFFF]">{tile.title}</p>
                          </div>
                          <span className="font-mono-label text-[10px] text-white/80 shrink-0">
                            {tile.location} · {tile.year}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* 4. SERVICES SECTION (#services) — 04. Our Core Services A–E + Process Timeline */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="border-b border-[#E0E0E0] bg-[#FFFFFF]"
        >
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
            <ServicesScopeSection />
            <ProcessGantt />
          </div>
        </section>

        {/* 5. ABOUT SECTION (#about) — Leadership, Dark Mode Archi. Approach, Studio Overview, LAM Ledger, Philosophy & Vision/Mission */}
        <section id="about" aria-labelledby="about-heading">
          <PeopleSection />
          {/* Dark Mode Philosophy Band */}
          <div className="bg-[#141414] text-[#FFFFFF] border-b border-[#2A2A2A]">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 space-y-8">
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-3">
                      01. ABOUT &amp; STUDIO APPROACH
                    </p>
                    <h2
                      id="about-heading"
                      className="font-editorial text-5xl sm:text-6xl font-bold tracking-tight text-[#FFFFFF]"
                    >
                      Archi.
                    </h2>
                  </div>

                  <div className="space-y-6 pt-4 border-t border-white/20">
                    {ARCHI_PRINCIPLES.map((principle) => (
                      <div
                        key={principle.code}
                        className="grid grid-cols-[44px_1px_1fr] gap-5 items-start"
                      >
                        <span className="font-mono-label text-xs tracking-[0.08em] text-[#9A9A9A] pt-0.5">
                          {principle.code}
                        </span>
                        <div className="w-[1px] h-full min-h-[56px] bg-white/25" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-semibold tracking-wide text-[#FFFFFF] mb-1.5">
                            {principle.title}
                          </h3>
                          <p className="text-[13px] leading-[1.7] text-[#B8B8B8]">
                            {principle.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-8 border-b border-white/20">
                    <div className="space-y-3">
                      <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#9A9A9A]">
                        STUDIO OVERVIEW
                      </p>
                      <p className="text-[13px] leading-[1.8] text-[#D4D4D4]">
                        WAN AZAMI HAMZAH ARCHITECT is an architectural consultancy dedicated to
                        delivering thoughtful architectural solutions through a balanced approach to
                        design, technical expertise and project coordination.
                      </p>
                    </div>
                    <div className="space-y-3 sm:border-l sm:border-white/20 sm:pl-8">
                      <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#9A9A9A]">
                        STATUTORY PRACTICE
                      </p>
                      <p className="text-[13px] leading-[1.8] text-[#D4D4D4]">
                        The practice provides comprehensive services from conceptual planning and
                        feasibility studies to design development, construction documentation and
                        statutory authority submissions.
                      </p>
                    </div>
                  </div>

                  <div className="group">
                    <div className="aspect-[16/9] w-full overflow-hidden border border-white/15 bg-[#1C1C1C]">
                      <StudioImage
                        src={MONOGRAPH_IMAGES.archiVault}
                        alt="Wide black-and-white photograph of a monumental ribbed long-span concrete vault museum ceiling"
                        fallbackTitle="RIBBED CONCRETE VAULT STUDY"
                        className="w-full h-full object-cover mono-plate"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#9A9A9A]">
                      <span>FIG 01 · RIBBED LONG-SPAN CONCRETE VAULT</span>
                      <PaginationSquares activeIndex={1} dark />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Light Mode Practice Details, LAM Ledger, 02. Philosophy & 03. Vision & Mission */}
          <div className="bg-[#F4F4F4] border-b border-[#E0E0E0]">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24 space-y-20">
              {/* Studio Overview + Official LAM Practice Registration */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
                    STUDIO OVERVIEW
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                    Design Integrity, Technical Coordination &amp; Built Environments
                  </h3>
                  <div className="space-y-4 text-[13px] leading-[1.8] text-[#666666] pt-2">
                    <p>
                      With an understanding of the relationship between architecture, the built
                      environment and regulatory requirements, the firm aims to provide practical,
                      functional and aesthetically considered solutions that respond to each
                      project&apos;s unique objectives.
                    </p>
                    <p>
                      Our approach places importance on design integrity, technical coordination,
                      regulatory compliance and effective communication throughout the development
                      process. We believe that successful architecture goes beyond creating
                      buildings—it involves understanding people, responding to the surrounding
                      environment and translating ideas into meaningful built spaces.
                    </p>
                  </div>
                </div>

                {/* Official Registration Table */}
                <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E0E0E0] p-6 sm:p-8">
                  <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-4">
                    PRACTICE REGISTRATION
                  </p>
                  <dl className="divide-y divide-[#E0E0E0] border-t border-b border-[#E0E0E0] text-xs">
                    <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <dt className="font-mono-label uppercase text-[#666666]">Kategori</dt>
                      <dd className="font-medium text-[#111111]">
                        Architectural Consultancy Practice
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <dt className="font-mono-label uppercase text-[#666666]">
                        No. Pendaftaran LAM
                      </dt>
                      <dd className="font-mono-label font-semibold text-[#111111]">SP/W 56</dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <dt className="font-mono-label uppercase text-[#666666]">
                        Arkitek Prinsipal
                      </dt>
                      <dd className="font-medium text-[#111111]">Wan Azami bin Hamzah</dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* 02. OUR PHILOSOPHY */}
              <div className="pt-16 border-t border-[#E0E0E0]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
                  <div className="lg:col-span-7">
                    <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-2">
                      02. OUR PHILOSOPHY
                    </p>
                    <h3
                      className="font-editorial text-2xl sm:text-4xl font-semibold tracking-tight text-[#111111]"
                      style={{ textWrap: 'balance' }}
                    >
                      Design With Purpose. Architecture With Meaning.
                    </h3>
                  </div>
                  <div className="lg:col-span-5 text-[13px] leading-[1.7] text-[#666666]">
                    We believe that every architectural project begins with an idea, a purpose and
                    an opportunity to create something meaningful.
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 border border-[#E0E0E0] bg-[#FFFFFF] divide-y md:divide-y-0 md:divide-x divide-[#E0E0E0]">
                  {PHILOSOPHY_PRINCIPLES.map((principle) => (
                    <div key={principle.number} className="p-6 sm:p-8">
                      <span className="font-mono-label text-[10px] text-[#666666] block mb-3">
                        {principle.number}
                      </span>
                      <h4 className="font-editorial text-lg font-semibold text-[#111111] mb-2.5">
                        {principle.number} — {principle.title}
                      </h4>
                      <p className="text-[13px] leading-[1.7] text-[#666666]">{principle.copy}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 03. VISION & MISSION */}
              <div className="pt-16 border-t border-[#E0E0E0] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5">
                  <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-2">
                    03. VISION &amp; MISSION
                  </p>
                  <p className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#111111] mb-3">
                    Our Vision
                  </p>
                  <p
                    className="font-editorial text-xl sm:text-2xl font-medium leading-relaxed text-[#111111]"
                    style={{ textWrap: 'balance' }}
                  >
                    To be a trusted architectural consultancy recognised for delivering thoughtful
                    design solutions, professional services and meaningful contributions to the built
                    environment.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#666666] mb-4">
                    Our Mission
                  </p>
                  <ul className="divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-[#FFFFFF]">
                    {MISSION_STATEMENTS.map((statement, idx) => (
                      <li key={statement} className="p-4 sm:px-6 flex items-start gap-5">
                        <span className="font-mono-label text-[11px] text-[#666666] shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="text-[13px] leading-[1.7] text-[#111111]">
                          {statement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. CONTACT & WEBSITE FOOTER (#contact) */}
      <footer id="contact" className="bg-[#FFFFFF] text-[#111111]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Studio Info & Coordinates */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="font-mono-label text-[10px] tracking-[0.12em] uppercase text-[#666666] mb-2">
                  CONTACT &amp; INQUIRIES
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
                  Start a Project Conversation
                </h2>
                <p className="mt-3 text-[13px] leading-[1.75] text-[#666666] max-w-md">
                  Reach out for architectural consultancy, civic competitions, town planning
                  submissions, and technical collaboration.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E0E0E0]">
                <div className="space-y-2">
                  <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                    <span>STUDIO ADDRESS</span>
                  </p>
                  <p className="text-xs leading-[1.75] text-[#111111]">
                    No. 2 Jalan Merah Pelangi Satu, U9/19a, Kelab Golf Monterez, 40150 Shah Alam,
                    Selangor, Malaysia
                  </p>
                  <p className="font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666] pt-1">
                    Zurich / Tokyo / Kuala Lumpur
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#111111]" />
                    <span>DIRECT CONTACT</span>
                  </p>
                  <div className="space-y-1 font-mono-label text-xs text-[#111111]">
                    <p>
                      <a href="tel:+60192063100" className="hover:underline">
                        019-206 3100
                      </a>{' '}
                      <span className="text-[#666666]">(Wan Azami)</span>
                    </p>
                    <p>
                      <a href="tel:+60123240914" className="hover:underline">
                        012-324 0914
                      </a>{' '}
                      <span className="text-[#666666]">(Wan Muhammad Khairil)</span>
                    </p>
                  </div>
                  <div className="pt-1">
                    <a
                      href="mailto:wah.architect@gmail.com"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#111111] border-b border-[#111111] pb-0.5 hover:opacity-65"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>wah.architect@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Footer Panoramic Bridge Plate */}
              <div className="aspect-[16/6] w-full overflow-hidden border border-[#E0E0E0] bg-[#F4F4F4]">
                <StudioImage
                  src={MONOGRAPH_IMAGES.closingBridge}
                  alt="Panoramic monochrome concrete bridge stretching across mist-covered water"
                  fallbackTitle="HORIZON CONCRETE CROSSING"
                  className="w-full h-full object-cover mono-plate"
                />
              </div>
            </div>

            {/* Right Interactive Project Inquiry Form */}
            <div className="lg:col-span-6 bg-[#F4F4F4] border border-[#E0E0E0] p-6 sm:p-10">
              {inquirySent ? (
                <div className="py-10 space-y-4">
                  <div className="w-10 h-10 bg-[#111111] text-[#FFFFFF] flex items-center justify-center">
                    <Check className="w-4 h-4" />
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#111111]">
                    Inquiry Logged
                  </h3>
                  <p className="text-[13px] leading-[1.75] text-[#666666]">
                    Thank you, {inquiryName}. Your inquiry regarding {inquirySubject} has been
                    recorded for our principal desk at {inquiryEmail}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setInquirySent(false);
                      setInquiryName('');
                      setInquiryEmail('');
                      setInquiryMessage('');
                    }}
                    className="px-5 py-2.5 bg-[#111111] text-[#FFFFFF] text-xs font-medium tracking-[0.04em] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-5">
                  <div className="pb-4 border-b border-[#E0E0E0]">
                    <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
                      COMMISSION BRIEF
                    </p>
                    <h3 className="font-editorial text-xl font-semibold text-[#111111] mt-1">
                      Direct Studio Inquiry
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666] mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E0E0E0] text-sm focus:outline-2 focus:outline-[#111111]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666] mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E0E0E0] text-sm focus:outline-2 focus:outline-[#111111]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666] mb-1.5"
                    >
                      Scope / Typology
                    </label>
                    <select
                      id="contact-subject"
                      value={inquirySubject}
                      onChange={(e) => setInquirySubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E0E0E0] text-sm focus:outline-2 focus:outline-[#111111]"
                    >
                      <option>Architectural Consultancy</option>
                      <option>Civic Museums &amp; Cultural</option>
                      <option>Long-Span Concrete Structures</option>
                      <option>Urban Masterplans &amp; Planning</option>
                      <option>Statutory Submission &amp; Authority Liaison</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666] mb-1.5"
                    >
                      Project Outline *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder="Site location, approximate scale, and target timeline"
                      className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E0E0E0] text-sm focus:outline-2 focus:outline-[#111111]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 bg-[#111111] text-[#FFFFFF] text-xs font-medium tracking-[0.06em] uppercase hover:opacity-85 transition-opacity cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Terms Bar */}
        <div className="border-t border-[#E0E0E0] bg-[#F4F4F4]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[11px] tracking-[0.04em] inline-flex items-center gap-2 text-[#111111]">
              <Copyright className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>2026 WAN AZAMI HAMZAH ARCHITECT · ALL RIGHTS RESERVED</span>
            </p>
            <div className="flex items-center gap-6">
              <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
                LAM SP/W 56
              </span>
              <button
                type="button"
                onClick={() => setTermsOpen(true)}
                className="text-[11px] tracking-[0.06em] uppercase text-[#111111] underline underline-offset-4 hover:opacity-65 transition-opacity cursor-pointer"
              >
                Terms and Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        allProjects={MONOGRAPH_PROJECTS}
      />
      <TermsModal isOpen={termsOpen} onClose={() => setTermsOpen(false)} />
    </div>
  );
}

export default App;
