import React, { useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { OPEN_ROLES, CareerRole } from '../data/studioData';

export const CareersSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(OPEN_ROLES[0].id);
  const [applyingRole, setApplyingRole] = useState<CareerRole | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim()) return;
    setSubmitted(true);
  };

  const closeModal = () => {
    setApplyingRole(null);
    setSubmitted(false);
    setApplicantName('');
    setApplicantEmail('');
    setPortfolioUrl('');
  };

  return (
    <section
      id="career"
      aria-labelledby="career-heading"
      className="border-b border-[#E0E0E0] bg-[#FFFFFF]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E0E0E0]">
          <div>
            <p className="font-mono-label text-[10px] tracking-[0.12em] uppercase text-[#666666] mb-2">
              STUDIO RECRUITMENT
            </p>
            <h2
              id="career-heading"
              className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]"
            >
              Career &amp; Practice Opportunities
            </h2>
          </div>
          <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
            SHAH ALAM, SELANGOR · {OPEN_ROLES.length} OPEN POSITIONS
          </span>
        </div>

        <div className="divide-y divide-[#E0E0E0] border-b border-[#E0E0E0]">
          {OPEN_ROLES.map((role) => {
            const isExpanded = role.id === expandedId;
            return (
              <div key={role.id}>
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? '' : role.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left py-5 px-2 grid grid-cols-1 md:grid-cols-12 items-center gap-3 hover:bg-[#F4F4F4] transition-colors cursor-pointer"
                >
                  <div className="md:col-span-5 flex items-center gap-4">
                    <span className="font-mono-label text-[11px] text-[#666666] shrink-0">
                      {role.code}
                    </span>
                    <span className="font-editorial text-base font-semibold text-[#111111]">
                      {role.title}
                    </span>
                  </div>

                  <div className="md:col-span-3 font-mono-label text-[11px] tracking-[0.06em] uppercase text-[#666666]">
                    {role.department}
                  </div>

                  <div className="md:col-span-2 text-xs text-[#666666]">
                    {role.location}
                  </div>

                  <div className="md:col-span-2 flex items-center md:justify-end">
                    <span
                      className={`inline-block px-2.5 py-0.5 font-mono-label text-[10px] tracking-[0.08em] uppercase ${
                        role.status === 'URGENT'
                          ? 'bg-[#111111] text-[#FFFFFF]'
                          : 'bg-[#F4F4F4] border border-[#E0E0E0] text-[#111111]'
                      }`}
                    >
                      {role.status}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="pb-6 pt-3 px-2 bg-[#F4F4F4]/60 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                    <div className="lg:col-span-8 space-y-4">
                      <p className="text-[13px] leading-relaxed text-[#666666]">
                        {role.summary}
                      </p>
                      <ul className="space-y-1.5">
                        {role.requirements.map((req) => (
                          <li
                            key={req}
                            className="text-[12px] text-[#111111] flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 bg-[#111111] mt-1.5 shrink-0" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-4 flex lg:justify-end">
                      <button
                        type="button"
                        onClick={() => setApplyingRole(role)}
                        className="inline-flex items-center gap-2 bg-[#111111] text-[#FFFFFF] hover:opacity-85 px-5 py-2.5 text-xs font-medium tracking-[0.04em] transition-opacity cursor-pointer whitespace-nowrap"
                      >
                        <span>Apply for Role</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Swiss Monochrome Application Modal */}
      {applyingRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          className="fixed inset-0 z-50 bg-[#141414]/80 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-[#FFFFFF] border border-[#111111] text-[#111111]">
            <div className="px-6 py-4 border-b border-[#E0E0E0] bg-[#F4F4F4] flex items-center justify-between">
              <div>
                <p className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666] mb-0.5">
                  {applyingRole.code} · {applyingRole.location}
                </p>
                <h3 id="career-modal-title" className="font-editorial text-lg font-semibold">
                  Apply: {applyingRole.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close application modal"
                className="w-9 h-9 border border-[#E0E0E0] bg-[#FFFFFF] flex items-center justify-center hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8">
                <div className="w-9 h-9 bg-[#111111] text-[#FFFFFF] flex items-center justify-center mb-5">
                  <Check className="w-4 h-4" />
                </div>
                <h4 className="font-editorial text-xl font-semibold mb-2">
                  Application Received
                </h4>
                <p className="text-[13px] leading-relaxed text-[#666666] mb-6">
                  Thank you, {applicantName}. Our studio team will review your portfolio for{' '}
                  {applyingRole.title} and contact {applicantEmail}.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2 bg-[#111111] text-[#FFFFFF] text-xs tracking-[0.04em] cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="p-6 space-y-4">
                <div>
                  <label
                    htmlFor="applicant-name"
                    className="block font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="applicant-name"
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Ar. Farah Nadiah"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E0E0E0] text-sm focus:outline-2 focus:outline-[#111111]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="applicant-email"
                    className="block font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="applicant-email"
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="farah@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E0E0E0] text-sm focus:outline-2 focus:outline-[#111111]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="applicant-portfolio"
                    className="block font-mono-label text-[10px] tracking-[0.08em] uppercase text-[#666666] mb-1.5"
                  >
                    Portfolio Link (PDF / Website)
                  </label>
                  <input
                    id="applicant-portfolio"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://portfolio.example.com/work.pdf"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E0E0E0] text-sm focus:outline-2 focus:outline-[#111111]"
                  />
                </div>

                <div className="pt-3 border-t border-[#E0E0E0] flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 border border-[#E0E0E0] text-xs text-[#666666] hover:text-[#111111] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#111111] text-[#FFFFFF] text-xs font-medium tracking-[0.04em] cursor-pointer"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
