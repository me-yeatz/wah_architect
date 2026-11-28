import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  MONOGRAPH_PROJECTS,
  MonographProject,
  TypologyCategory,
} from '../data/monographData';
import { PaginationSquares, StudioImage } from './CadWireframes';

interface SelectedWorksSpreadsProps {
  activeTypology: TypologyCategory;
  onTypologyChange: (typology: TypologyCategory) => void;
  onOpenProject: (project: MonographProject) => void;
}

const TYPOLOGIES: TypologyCategory[] = [
  'All',
  'Civic & Sacred',
  'Civic Museums',
  'Long-Span Concrete',
  'Urban Masterplans',
];

export const SelectedWorksSpreads: React.FC<SelectedWorksSpreadsProps> = ({
  activeTypology,
  onTypologyChange,
  onOpenProject,
}) => {
  const [verticalFocusDot, setVerticalFocusDot] = React.useState<0 | 1 | 2>(1);

  const filteredProjects =
    activeTypology === 'All'
      ? MONOGRAPH_PROJECTS
      : MONOGRAPH_PROJECTS.filter((p) => p.typology === activeTypology);

  return (
    <section
      id="selected-works"
      aria-labelledby="selected-works-heading"
      className="bg-[#FFFFFF] border-b border-[#E0E0E0]"
    >
      {/* Top Filter & Section Bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-16 pb-10 border-b border-[#E0E0E0]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono-label text-[11px] tracking-[0.1em] uppercase text-[#666666] mb-2">
              ARCHITECTURAL MONOGRAPH · 2023–2026
            </p>
            <h2
              id="selected-works-heading"
              className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]"
            >
              Selected Works
            </h2>
          </div>

          {/* Typology Filter Tabs */}
          <div
            className="flex flex-wrap border border-[#E0E0E0] bg-[#FFFFFF] self-start lg:self-auto"
            role="group"
            aria-label="Filter selected works by typology"
          >
            {TYPOLOGIES.map((typ, idx) => {
              const active = activeTypology === typ;
              return (
                <button
                  key={typ}
                  type="button"
                  onClick={() => onTypologyChange(typ)}
                  className={`px-3.5 py-2 text-xs font-medium tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    idx > 0 ? 'border-l border-[#E0E0E0]' : ''
                  } ${
                    active
                      ? 'bg-[#111111] text-[#FFFFFF]'
                      : 'text-[#666666] hover:text-[#111111] hover:bg-[#F4F4F4]'
                  }`}
                >
                  {typ}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modular Project Spreads */}
      <div className="divide-y divide-[#E0E0E0]">
        {filteredProjects.map((project) => {
          /* LAYOUT 1: Project_01 (Standard Split) */
          if (project.layoutVariant === 'standard-split') {
            return (
              <article
                key={project.id}
                className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Left Column: Title + Technical Specs + Two Square Detail Thumbnails */}
                <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E0E0E0] bg-[#FFFFFF]">
                  <div className="space-y-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-1.5">
                          {project.typology}
                        </p>
                        <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                          {project.indexCode}
                        </h3>
                        <p className="text-sm font-medium text-[#111111] mt-1">{project.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        aria-label={`Open ${project.indexCode} case study`}
                        className="w-9 h-9 border border-[#E0E0E0] flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[13px] leading-[1.7] text-[#666666]">{project.summary}</p>

                    {/* Technical Specs List */}
                    <dl className="border-t border-[#E0E0E0] divide-y divide-[#E0E0E0] text-xs">
                      <div className="py-2.5 flex items-center justify-between gap-4">
                        <dt className="font-mono-label uppercase text-[#666666]">Location</dt>
                        <dd className="font-medium text-[#111111]">{project.location}</dd>
                      </div>
                      <div className="py-2.5 flex items-center justify-between gap-4">
                        <dt className="font-mono-label uppercase text-[#666666]">Span / Area</dt>
                        <dd className="font-mono-label font-medium text-[#111111]">
                          {project.spanOrArea}
                        </dd>
                      </div>
                      <div className="py-2.5 flex items-center justify-between gap-4">
                        <dt className="font-mono-label uppercase text-[#666666]">Year</dt>
                        <dd className="font-mono-label font-medium text-[#111111]">
                          {project.year}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Two Square Detail Thumbnails + Pagination Marker */}
                  <div className="mt-8 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {project.detailImages.map((img, i) => (
                        <button
                          key={img + i}
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="group aspect-square w-full overflow-hidden border border-[#E0E0E0] bg-[#F4F4F4] cursor-pointer block"
                        >
                          <StudioImage
                            src={img}
                            alt={project.detailAlts[i]}
                            fallbackTitle={`${project.indexCode} DETAIL 0${i + 1}`}
                            className="w-full h-full object-cover mono-plate"
                          />
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="font-mono-label text-[11px] tracking-[0.06em] uppercase text-[#111111] border-b border-[#111111] pb-0.5 hover:opacity-65 transition-opacity cursor-pointer"
                      >
                        Inspect Dossier
                      </button>
                      <PaginationSquares activeIndex={project.paginationIndex} />
                    </div>
                  </div>
                </div>

                {/* Right Column: Full-Height Vertical Structural Photograph */}
                <div className="lg:col-span-7 bg-[#F4F4F4]">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="group block w-full h-full min-h-[380px] lg:min-h-[600px] overflow-hidden cursor-pointer text-left"
                    aria-label={`View ${project.name} vertical structural photograph`}
                  >
                    <StudioImage
                      src={project.primaryImage}
                      alt={project.primaryAlt}
                      fallbackTitle={project.name}
                      className="w-full h-full object-cover mono-plate"
                    />
                  </button>
                </div>
              </article>
            );
          }

          /* LAYOUT 2: Project_02 (Vertical Focus) */
          if (project.layoutVariant === 'vertical-focus') {
            const centerImg =
              verticalFocusDot === 1
                ? project.primaryImage
                : verticalFocusDot === 0
                ? project.detailImages[0]
                : project.detailImages[1];

            return (
              <article
                key={project.id}
                className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#FFFFFF]"
              >
                {/* Left Column: Title, Bulleted Structural Details & Caption Box */}
                <div className="lg:col-span-4 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E0E0E0]">
                  <div className="space-y-6">
                    <div>
                      <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-1.5">
                        {project.location} · {project.year}
                      </p>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                        {project.indexCode}
                      </h3>
                      <p className="text-sm font-medium text-[#111111] mt-1">{project.name}</p>
                    </div>

                    <ul className="space-y-2.5 border-t border-[#E0E0E0] pt-5">
                      {project.engineeringNotes.map((note) => (
                        <li
                          key={note}
                          className="text-[12px] leading-[1.65] text-[#666666] flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 bg-[#111111] mt-1.5 shrink-0" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Caption Box */}
                  <div className="mt-8 bg-[#F4F4F4] border border-[#E0E0E0] p-5 space-y-3">
                    <div className="flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#666666]">
                      <span>{project.typology}</span>
                      <span>{project.spanOrArea}</span>
                    </div>
                    <p className="text-xs leading-[1.65] text-[#111111]">{project.summary}</p>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111] pb-0.5 hover:opacity-65 cursor-pointer"
                    >
                      <span>Open Technical Sheet</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Center Column: Tall Vertical Architectural Photograph */}
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E0E0E0] bg-[#F4F4F4]">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="group block w-full h-full min-h-[420px] lg:min-h-[620px] overflow-hidden cursor-pointer"
                  >
                    <StudioImage
                      src={centerImg}
                      alt={project.primaryAlt}
                      fallbackTitle={project.name}
                      className="w-full h-full object-cover mono-plate"
                    />
                  </button>
                </div>

                {/* Right Column: Two Stacked Detail Crops + Bottom Square Pagination Dots */}
                <div className="lg:col-span-3 p-6 sm:p-8 flex flex-col justify-between bg-[#F4F4F4]">
                  <div className="space-y-5">
                    <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
                      STRUCTURAL CROPS
                    </p>
                    {project.detailImages.map((img, i) => (
                      <button
                        key={img + i}
                        type="button"
                        onClick={() => setVerticalFocusDot(i === 0 ? 0 : 2)}
                        className="group block w-full aspect-[4/3] overflow-hidden border border-[#E0E0E0] bg-[#FFFFFF] cursor-pointer"
                      >
                        <StudioImage
                          src={img}
                          alt={project.detailAlts[i]}
                          fallbackTitle={`${project.indexCode} CROP 0${i + 1}`}
                          className="w-full h-full object-cover mono-plate"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E0E0E0] flex items-center justify-between">
                    <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
                      VIEW 0{verticalFocusDot + 1} / 03
                    </span>
                    <PaginationSquares
                      activeIndex={verticalFocusDot}
                      onSelect={setVerticalFocusDot}
                    />
                  </div>
                </div>
              </article>
            );
          }

          /* LAYOUT 3: Project_03 (Panoramic Feature) */
          if (project.layoutVariant === 'panoramic-feature') {
            return (
              <article
                key={project.id}
                className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#FFFFFF]"
              >
                {/* Left Column: Title, Bulleted Specs & Two Bottom Square Thumbnails */}
                <div className="lg:col-span-4 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E0E0E0]">
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-1.5">
                          {project.typology} · {project.year}
                        </p>
                        <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                          {project.indexCode}
                        </h3>
                        <p className="text-sm font-medium text-[#111111] mt-1">{project.name}</p>
                      </div>
                    </div>

                    <ul className="border-t border-[#E0E0E0] pt-4 space-y-2 text-xs text-[#666666]">
                      <li className="flex justify-between gap-2">
                        <span className="font-mono-label uppercase">Site</span>
                        <span className="text-[#111111] font-medium">{project.location}</span>
                      </li>
                      <li className="flex justify-between gap-2">
                        <span className="font-mono-label uppercase">Volume</span>
                        <span className="font-mono-label text-[#111111] font-medium">
                          {project.spanOrArea}
                        </span>
                      </li>
                      <li className="flex justify-between gap-2">
                        <span className="font-mono-label uppercase">Structure</span>
                        <span className="text-[#111111] font-medium text-right">
                          Cantilever Slab
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {project.detailImages.map((img, i) => (
                        <button
                          key={img + i}
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="group aspect-square w-full overflow-hidden border border-[#E0E0E0] bg-[#F4F4F4] cursor-pointer"
                        >
                          <StudioImage
                            src={img}
                            alt={project.detailAlts[i]}
                            fallbackTitle={`${project.indexCode} THUMB 0${i + 1}`}
                            className="w-full h-full object-cover mono-plate"
                          />
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111] pb-0.5 hover:opacity-65 cursor-pointer"
                      >
                        Elevation Plate
                      </button>
                      <PaginationSquares activeIndex={project.paginationIndex} />
                    </div>
                  </div>
                </div>

                {/* Right Column: Wide Panoramic Elevation + Overlapping White Spec Card */}
                <div className="lg:col-span-8 p-6 sm:p-10 bg-[#F4F4F4] flex flex-col justify-center">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="group block w-full aspect-[16/9] overflow-hidden border border-[#E0E0E0] bg-[#FFFFFF] cursor-pointer"
                    >
                      <StudioImage
                        src={project.primaryImage}
                        alt={project.primaryAlt}
                        fallbackTitle={project.name}
                        className="w-full h-full object-cover mono-plate"
                      />
                    </button>

                    {/* Overlapping Pure White Specification Caption Card */}
                    <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:right-6 lg:max-w-md bg-[#FFFFFF] border border-[#E0E0E0] p-5 shadow-none">
                      <div className="flex items-center justify-between font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-2">
                        <span>PANORAMIC ELEVATION · {project.indexCode}</span>
                        <span>1:200</span>
                      </div>
                      <p className="text-xs leading-[1.65] text-[#111111] mb-3">
                        {project.summary}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#111111] hover:opacity-65 cursor-pointer"
                      >
                        <span>View Full Monograph</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          }

          /* LAYOUT 4: Project_04 (Inverted Split) */
          if (project.layoutVariant === 'inverted-split') {
            return (
              <article
                key={project.id}
                className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#FFFFFF]"
              >
                {/* Left Column: Top-Left Header Over Large Monochrome Aerial Photograph */}
                <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#E0E0E0] flex flex-col">
                  <div className="p-6 sm:p-10 border-b border-[#E0E0E0] flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-[#FFFFFF]">
                    <div>
                      <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-1.5">
                        {project.typology} · {project.location}
                      </p>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                        {project.indexCode} — {project.name}
                      </h3>
                    </div>
                    <span className="font-mono-label text-xs text-[#111111] shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="group block w-full flex-1 min-h-[360px] overflow-hidden bg-[#F4F4F4] cursor-pointer"
                  >
                    <StudioImage
                      src={project.primaryImage}
                      alt={project.primaryAlt}
                      fallbackTitle={project.name}
                      className="w-full h-full object-cover mono-plate"
                    />
                  </button>
                </div>

                {/* Right Off-White Panel: Two Square Structural Photos Top + Bulleted Engineering Notes Below */}
                <div className="lg:col-span-5 bg-[#F4F4F4] p-6 sm:p-10 flex flex-col justify-between">
                  <div className="grid grid-cols-2 gap-4">
                    {project.detailImages.map((img, i) => (
                      <button
                        key={img + i}
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="group aspect-square w-full overflow-hidden border border-[#E0E0E0] bg-[#FFFFFF] cursor-pointer"
                      >
                        <StudioImage
                          src={img}
                          alt={project.detailAlts[i]}
                          fallbackTitle={`${project.indexCode} SITE 0${i + 1}`}
                          className="w-full h-full object-cover mono-plate"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="border-t border-[#E0E0E0] pt-5">
                      <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-3">
                        URBAN ENGINEERING NOTES · {project.spanOrArea}
                      </p>
                      <ul className="space-y-2.5">
                        {project.engineeringNotes.map((note) => (
                          <li
                            key={note}
                            className="text-[12px] leading-[1.65] text-[#111111] flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 bg-[#111111] mt-1.5 shrink-0" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#E0E0E0] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111] pb-0.5 hover:opacity-65 cursor-pointer"
                      >
                        <span>Masterplan Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      <PaginationSquares activeIndex={project.paginationIndex} />
                    </div>
                  </div>
                </div>
              </article>
            );
          }

          /* LAYOUT 5: Hero Elevation - 65% / 35% Split */
          if (project.layoutVariant === 'hero-elevation') {
            const imgToneClass = project.preserveColor ? '' : 'mono-plate';
            return (
              <article
                key={project.id}
                className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[65%_35%] items-stretch bg-[#FFFFFF]"
              >
                {/* Left 65% Column: Title Above Large Architectural Photograph */}
                <div className="p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#E0E0E0] flex flex-col justify-between">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E0E0E0]">
                    <div>
                      <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-1.5">
                        {project.typology} · {project.spanOrArea} · {project.status.toUpperCase()}
                      </p>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                        {project.indexCode} — {project.name}
                      </h3>
                    </div>
                    <span className="font-mono-label text-xs text-[#666666]">{project.location}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="group mt-6 block w-full aspect-[16/9] overflow-hidden border border-[#E0E0E0] bg-[#F4F4F4] cursor-pointer"
                  >
                    <StudioImage
                      src={project.primaryImage}
                      alt={project.primaryAlt}
                      fallbackTitle={project.name}
                      className={`w-full h-full object-cover ${imgToneClass}`}
                    />
                  </button>
                </div>

                {/* Right 35% Off-White Sidebar: Project Status, Architecture Style & Overview */}
                <div className="bg-[#F4F4F4] p-6 sm:p-10 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="border border-[#E0E0E0] bg-[#FFFFFF] p-4 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#666666]">
                          Project Status
                        </span>
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.08em] bg-[#111111] text-[#FFFFFF] px-2.5 py-0.5">
                          {project.status}
                        </span>
                      </div>
                      {project.architectureStyle && (
                        <div className="pt-2 border-t border-[#E0E0E0] flex flex-col gap-0.5">
                          <span className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#666666]">
                            Architecture Style
                          </span>
                          <span className="font-medium text-[#111111]">
                            {project.architectureStyle}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
                        PROJECT OVERVIEW
                      </p>
                      <p className="text-[13px] leading-[1.7] text-[#111111]">{project.summary}</p>
                      <ul className="space-y-2 pt-2 border-t border-[#E0E0E0]">
                        {project.engineeringNotes.map((note) => (
                          <li
                            key={note}
                            className="text-[12px] leading-[1.6] text-[#666666] flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 bg-[#111111] mt-1.5 shrink-0" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#E0E0E0] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111] pb-0.5 hover:opacity-65 cursor-pointer"
                    >
                      <span>Project Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <PaginationSquares activeIndex={project.paginationIndex} />
                  </div>
                </div>
              </article>
            );
          }

          /* LAYOUT 6: Project_09 (Vertical Typographic Spine) */
          return (
            <article
              key={project.id}
              className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#FFFFFF]"
            >
              {/* Left Spine: 90-degree Counter-Clockwise Rotated Project_09 Title */}
              <div className="lg:col-span-2 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E0E0E0] flex lg:flex-col items-center lg:items-start justify-between bg-[#F4F4F4]">
                <span className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
                  {project.year} · ARCHIVE
                </span>

                <h3 className="lg:vertical-ccw-title font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-none select-none py-2">
                  {project.indexCode}
                </h3>

                <PaginationSquares activeIndex={project.paginationIndex} />
              </div>

              {/* Center: Tall Vertical Architectural Exterior Photograph */}
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E0E0E0] bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="group block w-full h-full min-h-[420px] lg:min-h-[600px] overflow-hidden cursor-pointer"
                >
                  <StudioImage
                    src={project.primaryImage}
                    alt={project.primaryAlt}
                    fallbackTitle={project.name}
                    className="w-full h-full object-cover mono-plate"
                  />
                </button>
              </div>

              {/* Right Split Detail & Specs Panel */}
              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-[#FFFFFF]">
                <div className="space-y-6">
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-1.5">
                      {project.typology} · {project.location}
                    </p>
                    <h4 className="font-editorial text-2xl font-semibold tracking-tight text-[#111111]">
                      {project.name}
                    </h4>
                  </div>

                  <p className="text-[13px] leading-[1.75] text-[#666666]">{project.summary}</p>

                  <div className="grid grid-cols-2 gap-4">
                    {project.detailImages.map((img, i) => (
                      <button
                        key={img + i}
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="group aspect-square w-full overflow-hidden border border-[#E0E0E0] bg-[#F4F4F4] cursor-pointer"
                      >
                        <StudioImage
                          src={img}
                          alt={project.detailAlts[i]}
                          fallbackTitle={`${project.indexCode} PLATE 0${i + 1}`}
                          className="w-full h-full object-cover mono-plate"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#E0E0E0] space-y-4">
                  <dl className="divide-y divide-[#E0E0E0] text-xs">
                    <div className="py-2 flex justify-between gap-4">
                      <dt className="font-mono-label uppercase text-[#666666]">Scale</dt>
                      <dd className="font-mono-label font-medium text-[#111111]">
                        {project.spanOrArea}
                      </dd>
                    </div>
                    <div className="py-2 flex justify-between gap-4">
                      <dt className="font-mono-label uppercase text-[#666666]">System</dt>
                      <dd className="font-medium text-[#111111] text-right">
                        {project.structuralSystem}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111] pb-0.5 hover:opacity-65 cursor-pointer"
                  >
                    <span>Inspect {project.indexCode}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
