import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { MonographProject } from '../data/monographData';
import { CadProjectDrawing, PaginationSquares, StudioImage } from './CadWireframes';

interface ProjectDetailModalProps {
  project: MonographProject | null;
  onClose: () => void;
  onSelectProject?: (project: MonographProject) => void;
  allProjects: MonographProject[];
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
}) => {
  const [plateTab, setPlateTab] = useState<'primary' | 'detail-1' | 'detail-2' | 'cad'>('primary');
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  useEffect(() => {
    setPlateTab('primary');
    setActiveGalleryIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const galleryImages =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : [
          { src: project.primaryImage, alt: project.primaryAlt },
          { src: project.detailImages[0], alt: project.detailAlts[0] },
          { src: project.detailImages[1], alt: project.detailAlts[1] },
        ];
  const activeGalleryImage = galleryImages[activeGalleryIndex] ?? galleryImages[0];

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 bg-[#141414]/85 flex items-center justify-center p-3 sm:p-6"
    >
      <div className="w-full max-w-5xl bg-[#FFFFFF] border border-[#111111] text-[#111111] max-h-[92vh] flex flex-col">
        {/* Top Monograph Header Bar */}
        <div className="px-6 py-4 border-b border-[#E0E0E0] bg-[#F4F4F4] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-mono-label text-xs font-medium tracking-[0.06em] text-[#111111] shrink-0">
              {project.indexCode}
            </span>
            <span className="text-[#E0E0E0]">|</span>
            <span className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#666666] truncate">
              {project.typology}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail modal"
            className="w-9 h-9 border border-[#E0E0E0] bg-[#FFFFFF] flex items-center justify-center hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Scrollable Monograph Split */}
        <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Plate Area */}
          <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#E0E0E0] bg-[#F4F4F4] p-5 sm:p-6 flex flex-col justify-between">
            <div className="aspect-[16/10] w-full bg-[#FFFFFF] border border-[#E0E0E0] overflow-hidden">
              {plateTab === 'primary' && (
                <StudioImage
                  src={activeGalleryImage.src}
                  alt={activeGalleryImage.alt}
                  fallbackTitle={project.name}
                  className={`w-full h-full object-cover ${
                    project.preserveColor ? '' : 'mono-plate'
                  }`}
                />
              )}
              {plateTab === 'detail-1' && (
                <StudioImage
                  src={project.detailImages[0]}
                  alt={project.detailAlts[0]}
                  fallbackTitle={`${project.indexCode} — Detail 01`}
                  className="w-full h-full object-cover mono-plate"
                />
              )}
              {plateTab === 'detail-2' && (
                <StudioImage
                  src={project.detailImages[1]}
                  alt={project.detailAlts[1]}
                  fallbackTitle={`${project.indexCode} — Detail 02`}
                  className="w-full h-full object-cover mono-plate"
                />
              )}
              {plateTab === 'cad' && (
                <CadProjectDrawing
                  variant={project.cadVariant}
                  code={project.indexCode}
                  areaSqm={project.spanOrArea}
                />
              )}
            </div>

            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className="mt-4 border border-[#E0E0E0] bg-[#FFFFFF] p-4">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
                    IMAGE GALLERY · ALL VIEWS
                  </p>
                  <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
                    {activeGalleryIndex + 1} / {galleryImages.length}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {galleryImages.map((image, idx) => {
                    const isActive = idx === activeGalleryIndex;
                    return (
                      <button
                        key={`${image.src}-${idx}`}
                        type="button"
                        onClick={() => {
                          setPlateTab('primary');
                          setActiveGalleryIndex(idx);
                        }}
                        className={`group relative aspect-[4/3] overflow-hidden border bg-[#F4F4F4] cursor-pointer ${
                          isActive ? 'border-[#111111]' : 'border-[#E0E0E0] hover:border-[#111111]'
                        }`}
                        aria-label={`Display ${project.name} image ${idx + 1}`}
                      >
                        <StudioImage
                          src={image.src}
                          alt={image.alt}
                          fallbackTitle={`${project.indexCode} VIEW ${idx + 1}`}
                          className={`w-full h-full object-cover ${
                            project.preserveColor ? '' : 'mono-plate'
                          }`}
                        />
                        <span className="absolute left-1.5 top-1.5 bg-[#FFFFFF]/90 px-1.5 py-0.5 font-mono-label text-[9px] tracking-[0.06em] text-[#111111] border border-[#E0E0E0]">
                          {idx === 0 ? 'MASTER' : `0${idx}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Plate Switcher Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap border border-[#E0E0E0] bg-[#FFFFFF]">
                {(
                  [
                    { key: 'primary', label: 'Primary Plate' },
                    { key: 'detail-1', label: 'Detail 01' },
                    { key: 'detail-2', label: 'Detail 02' },
                    { key: 'cad', label: 'CAD Section' },
                  ] as const
                ).map((tab, idx) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setPlateTab(tab.key)}
                    className={`px-3 py-1.5 text-[11px] font-medium tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap ${
                      idx > 0 ? 'border-l border-[#E0E0E0]' : ''
                    } ${
                      plateTab === tab.key
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <PaginationSquares activeIndex={project.paginationIndex} />
            </div>
          </div>

          {/* Right Technical Monograph Specifications */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#FFFFFF]">
            <div className="space-y-6">
              <div>
                <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-2">
                  {project.indexCode} · MONOGRAPH RECORD
                </p>
                <h2
                  id="project-modal-title"
                  className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] leading-tight"
                >
                  {project.name}
                </h2>
              </div>

              <p className="text-[13px] leading-[1.75] text-[#666666]">{project.summary}</p>

              {/* Spec Table */}
              <div className="border-t border-[#E0E0E0] divide-y divide-[#E0E0E0]">
                <div className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <span className="font-mono-label uppercase text-[#666666]">Project Status</span>
                  <span className="font-mono-label font-medium text-[#111111] text-right">
                    {project.status}
                  </span>
                </div>
                {project.architectureStyle && (
                  <div className="py-2.5 flex items-center justify-between gap-4 text-xs">
                    <span className="font-mono-label uppercase text-[#666666]">
                      Architecture Style
                    </span>
                    <span className="font-medium text-[#111111] text-right">
                      {project.architectureStyle}
                    </span>
                  </div>
                )}
                <div className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <span className="font-mono-label uppercase text-[#666666]">Location</span>
                  <span className="font-medium text-[#111111] text-right">{project.location}</span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <span className="font-mono-label uppercase text-[#666666]">Span / Area</span>
                  <span className="font-mono-label font-medium text-[#111111] text-right">
                    {project.spanOrArea}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <span className="font-mono-label uppercase text-[#666666]">Year</span>
                  <span className="font-mono-label font-medium text-[#111111] text-right">
                    {project.year}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <span className="font-mono-label uppercase text-[#666666]">Client</span>
                  <span className="font-medium text-[#111111] text-right">{project.client}</span>
                </div>
                <div className="py-2.5 flex flex-col gap-1 text-xs">
                  <span className="font-mono-label uppercase text-[#666666]">
                    Structural System
                  </span>
                  <span className="font-medium text-[#111111]">{project.structuralSystem}</span>
                </div>
              </div>

              {/* Engineering Notes */}
              <div className="pt-2">
                <p className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666] mb-3">
                  STRUCTURAL &amp; ENGINEERING NOTES
                </p>
                <ul className="space-y-2">
                  {project.engineeringNotes.map((note) => (
                    <li
                      key={note}
                      className="text-[12px] leading-[1.6] text-[#111111] flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 bg-[#111111] mt-1.5 shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prev / Next Monograph Bar */}
        {onSelectProject && (
          <div className="px-6 py-3.5 border-t border-[#E0E0E0] bg-[#FFFFFF] flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#111111] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{prevProject.indexCode}</span>
            </button>

            <span className="font-mono-label text-[10px] tracking-[0.1em] text-[#666666]">
              {currentIdx + 1} / {allProjects.length}
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#111111] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <span>{nextProject.indexCode}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
