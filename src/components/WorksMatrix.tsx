import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  DISPLAY_COLLAGE,
  DisplayCollageItem,
  MATRIX_PROJECTS,
  MatrixProject,
} from '../data/studioData';
import { CadProjectDrawing, StudioImage } from './CadWireframes';

type StatusFilter = 'ALL' | 'COMPLETED' | 'IN PROGRESS';

export const WorksMatrix: React.FC = () => {
  const [filter, setFilter] = useState<StatusFilter>('ALL');
  const [activeProject, setActiveProject] = useState<MatrixProject | null>(null);
  const [activeGalleryPlate, setActiveGalleryPlate] =
    useState<DisplayCollageItem | null>(null);
  const [modalTab, setModalTab] = useState<'photo' | 'cad'>('photo');

  const rows =
    filter === 'ALL'
      ? MATRIX_PROJECTS
      : MATRIX_PROJECTS.filter((p) => p.status === filter);

  useEffect(() => {
    if (!activeProject && !activeGalleryPlate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setActiveGalleryPlate(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProject, activeGalleryPlate]);

  return (
    <section
      id="projects"
      aria-labelledby="display-heading"
      className="border-b border-[#141414]/15 bg-[#F4F4F2]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-20 md:py-28">
        {/* Editorial Gallery Split: Design --Display + 3-Image Monochrome Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: 90-deg Clockwise Rotated Title + Project Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between min-h-[420px]">
            <div className="flex items-start gap-8">
              {/* Vertically Rotated 90deg Clockwise Title */}
              <h2
                id="display-heading"
                className="vertical-cw-label font-editorial text-4xl sm:text-5xl font-light text-[#141414] leading-none shrink-0 select-none"
              >
                Design
                <br />
                --Display
              </h2>

              <div className="pt-1 max-w-[230px] space-y-4">
                <div>
                  <span className="hairline-dash mb-3" />
                  <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#141414]">
                    Selected Spatial Studies
                  </p>
                </div>
                <p className="text-[12px] leading-[1.75] text-[#8E8E8E]">
                  Shadow play, quiet interior corridors, and bespoke dark timber joinery curated as
                  a continuous monochrome monograph.
                </p>
              </div>
            </div>

            <div className="mt-14 pt-6 border-t border-[#141414]/15 max-w-sm space-y-3">
              <span className="inline-block px-2 py-0.5 bg-[#E4E4E0] text-[#141414] text-[11px] tracking-[0.06em]">
                EXHIBITION PLATES
              </span>
              <span className="hairline-dash" />
              <p className="text-[12px] leading-[1.75] text-[#555555]">
                Every built interior and pavilion is documented in monochrome to foreground volume,
                daylight proportion, and tactile surface transitions.
              </p>
            </div>
          </div>

          {/* Right Column: Asymmetric 3-Image Monochrome Collage */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            {/* Image 1: Shadow Play */}
            <button
              type="button"
              onClick={() => setActiveGalleryPlate(DISPLAY_COLLAGE[0])}
              className="sm:col-span-6 group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141414]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEAE6]">
                <StudioImage
                  src={DISPLAY_COLLAGE[0].image}
                  alt={DISPLAY_COLLAGE[0].alt}
                  fallbackTitle={DISPLAY_COLLAGE[0].title}
                  className="w-full h-full object-cover grayscale transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2 font-mono-label text-[10px] tracking-[0.08em] text-[#8E8E8E]">
                {DISPLAY_COLLAGE[0].caption}
              </p>
            </button>

            {/* Image 2: Minimalist Corridors */}
            <button
              type="button"
              onClick={() => setActiveGalleryPlate(DISPLAY_COLLAGE[1])}
              className="sm:col-span-6 sm:mt-12 group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141414]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEAE6]">
                <StudioImage
                  src={DISPLAY_COLLAGE[1].image}
                  alt={DISPLAY_COLLAGE[1].alt}
                  fallbackTitle={DISPLAY_COLLAGE[1].title}
                  className="w-full h-full object-cover grayscale transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2 font-mono-label text-[10px] tracking-[0.08em] text-[#8E8E8E]">
                {DISPLAY_COLLAGE[1].caption}
              </p>
            </button>

            {/* Caption Block Bottom Left */}
            <div className="sm:col-span-5 flex flex-col justify-end py-4 pr-4">
              <span className="hairline-dash mb-3" />
              <p className="text-[11px] font-medium text-[#141414] mb-1.5">
                Wan Azami Hamzah Architect
              </p>
              <p className="text-[11px] leading-[1.7] text-[#8E8E8E]">
                Click any exhibition plate to inspect architectural specifications, material notes,
                and spatial provenance.
              </p>
            </div>

            {/* Image 3: Bespoke Interior Joinery */}
            <button
              type="button"
              onClick={() => setActiveGalleryPlate(DISPLAY_COLLAGE[2])}
              className="sm:col-span-7 group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141414]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEAE6]">
                <StudioImage
                  src={DISPLAY_COLLAGE[2].image}
                  alt={DISPLAY_COLLAGE[2].alt}
                  fallbackTitle={DISPLAY_COLLAGE[2].title}
                  className="w-full h-full object-cover grayscale transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2 font-mono-label text-[10px] tracking-[0.08em] text-[#8E8E8E]">
                {DISPLAY_COLLAGE[2].caption}
              </p>
            </button>
          </div>
        </div>

        {/* Minimalist Monochrome Project Index Table */}
        <div className="mt-20 pt-12 border-t border-[#141414]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="hairline-dash mb-3" />
              <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#141414]">
                Commission Index
              </h3>
            </div>

            <div className="inline-flex border border-[#141414]/20" role="group">
              {(['ALL', 'COMPLETED', 'IN PROGRESS'] as const).map((status, idx) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`px-3.5 py-1.5 text-[10px] tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    idx > 0 ? 'border-l border-[#141414]/20' : ''
                  } ${
                    filter === status
                      ? 'bg-[#141414] text-[#F4F4F2]'
                      : 'bg-transparent text-[#8E8E8E] hover:text-[#141414]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border-t border-b border-[#141414]/20">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#141414]/20 text-[10px] tracking-[0.08em] uppercase text-[#8E8E8E]">
                  <th scope="col" className="py-3.5 pr-4 font-normal">
                    PROJECT
                  </th>
                  <th scope="col" className="py-3.5 px-4 font-normal">
                    TYPOLOGY
                  </th>
                  <th scope="col" className="py-3.5 px-4 font-normal">
                    STATUS
                  </th>
                  <th scope="col" className="py-3.5 px-4 font-normal">
                    LOCATION
                  </th>
                  <th scope="col" className="py-3.5 pl-4 font-normal text-right">
                    YEAR
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141414]/10">
                {rows.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => {
                      setActiveProject(item);
                      setModalTab('photo');
                    }}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(item);
                        setModalTab('photo');
                      }
                    }}
                    className="group hover:bg-[#141414]/[0.03] transition-colors cursor-pointer"
                  >
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-label text-[11px] text-[#8E8E8E]">
                          {item.code}
                        </span>
                        <span className="font-editorial text-sm font-normal text-[#141414] group-hover:underline">
                          {item.project}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#8E8E8E] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[11px] tracking-[0.06em] uppercase text-[#8E8E8E]">
                      {item.typology}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 text-[10px] tracking-[0.06em] uppercase ${
                          item.status === 'COMPLETED'
                            ? 'bg-[#E4E4E0] text-[#141414]'
                            : 'border border-[#141414]/25 text-[#141414]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs text-[#555555]">{item.location}</td>
                    <td className="py-4 pl-4 font-mono-label text-xs text-[#141414] text-right">
                      {item.year}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 bg-[#141414]/80 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl bg-[#F4F4F2] border border-[#141414]/25 overflow-hidden">
            <div className="px-6 py-4 border-b border-[#141414]/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 bg-[#E4E4E0] text-[#141414] text-[10px] tracking-[0.08em] uppercase">
                  {activeProject.status}
                </span>
                <span className="font-mono-label text-xs text-[#8E8E8E]">
                  {activeProject.code}
                </span>
                <h3 id="case-modal-title" className="font-editorial text-lg font-normal">
                  {activeProject.project}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="w-9 h-9 border border-[#141414]/20 flex items-center justify-center hover:bg-[#141414] hover:text-[#F4F4F2] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 border-b md:border-b-0 md:border-r border-[#141414]/15 flex flex-col">
                <div className="px-4 py-2.5 border-b border-[#141414]/15 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.08em] uppercase text-[#8E8E8E]">
                    ARCHIVAL VIEW
                  </span>
                  <div className="inline-flex border border-[#141414]/20" role="group">
                    <button
                      type="button"
                      onClick={() => setModalTab('photo')}
                      className={`px-3 py-1 text-[10px] uppercase tracking-[0.06em] cursor-pointer ${
                        modalTab === 'photo'
                          ? 'bg-[#141414] text-[#F4F4F2]'
                          : 'text-[#8E8E8E]'
                      }`}
                    >
                      Photography
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalTab('cad')}
                      className={`px-3 py-1 text-[10px] uppercase tracking-[0.06em] border-l border-[#141414]/20 cursor-pointer ${
                        modalTab === 'cad'
                          ? 'bg-[#141414] text-[#F4F4F2]'
                          : 'text-[#8E8E8E]'
                      }`}
                    >
                      CAD Sheet
                    </button>
                  </div>
                </div>

                <div className="h-[300px] sm:h-[340px]">
                  {modalTab === 'photo' ? (
                    <StudioImage
                      src={activeProject.image}
                      alt={activeProject.imageAlt}
                      fallbackTitle={activeProject.project}
                      className="w-full h-full object-cover grayscale"
                    />
                  ) : (
                    <CadProjectDrawing
                      variant={activeProject.cadVariant}
                      code={activeProject.code}
                      areaSqm={activeProject.areaSqm}
                    />
                  )}
                </div>
              </div>

              <div className="md:col-span-5 p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] tracking-[0.08em] uppercase text-[#8E8E8E] mb-1">
                      ARCHITECTURAL BRIEF
                    </p>
                    <p className="text-[13px] leading-relaxed text-[#141414]">
                      {activeProject.summary}
                    </p>
                  </div>

                  <div className="border-t border-[#141414]/15 pt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8E8E8E]">CLIENT</span>
                      <span className="text-right">{activeProject.client}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8E8E8E]">LOCATION</span>
                      <span className="text-right">{activeProject.location}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8E8E8E]">AREA</span>
                      <span className="font-mono-label text-right">{activeProject.areaSqm}</span>
                    </div>
                    <div className="pt-2 border-t border-[#141414]/15">
                      <p className="text-[10px] uppercase tracking-[0.08em] text-[#8E8E8E] mb-1">
                        STRUCTURE
                      </p>
                      <p className="text-xs text-[#141414]">{activeProject.structuralSystem}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-[#141414]/15 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="px-4 py-2 bg-[#141414] text-[#F4F4F2] text-xs tracking-[0.04em] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Plate Lightbox */}
      {activeGalleryPlate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeGalleryPlate.title}
          className="fixed inset-0 z-50 bg-[#141414]/90 flex flex-col justify-between p-6 md:p-10 text-[#F4F4F2]"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <span className="font-mono-label text-xs tracking-[0.08em] text-white/75">
              {activeGalleryPlate.caption} — {activeGalleryPlate.title}
            </span>
            <button
              type="button"
              onClick={() => setActiveGalleryPlate(null)}
              aria-label="Close lightbox"
              className="w-9 h-9 border border-white/25 flex items-center justify-center hover:bg-[#F4F4F2] hover:text-[#141414] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="my-auto py-4 flex items-center justify-center max-h-[72vh]">
            <StudioImage
              src={activeGalleryPlate.image}
              alt={activeGalleryPlate.alt}
              fallbackTitle={activeGalleryPlate.title}
              className="max-h-[70vh] w-auto max-w-full object-contain grayscale"
            />
          </div>

          <div className="border-t border-white/15 pt-4 flex flex-wrap items-center justify-between gap-4 font-mono-label text-[11px] text-white/70">
            <span>{activeGalleryPlate.material}</span>
            <span>
              {activeGalleryPlate.location} · {activeGalleryPlate.year}
            </span>
          </div>
        </div>
      )}
    </section>
  );
};
