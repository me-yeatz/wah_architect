import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Project', href: '#project' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E0E0E0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#111111]"
        >
          <img
            src="/assets/aistudio/WhatsApp_Image_2023-12-26_at_8.58.18_PM_1__66892922.jpeg"
            alt="Wan Azami Hamzah Architect monogram logo"
            className="h-8 w-8 object-cover object-top grayscale contrast-125 border border-[#E0E0E0] shrink-0"
          />
          <span className="font-editorial text-xs sm:text-sm font-semibold tracking-[0.06em] uppercase text-[#111111]">
            WAN AZAMI HAMZAH ARCHITECT
          </span>
        </a>

        {/* Desktop Header Buttons: Home, Project, Services, About, Contact */}
        <nav
          aria-label="Primary Website Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-2 text-xs font-medium tracking-[0.04em] text-[#666666] hover:text-[#111111] hover:bg-[#F4F4F4] border border-transparent hover:border-[#E0E0E0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#111111]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden w-10 h-10 flex items-center justify-center border border-[#E0E0E0] bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E0E0E0] bg-[#FFFFFF]">
          <nav
            aria-label="Mobile Website Navigation"
            className="flex flex-col divide-y divide-[#E0E0E0]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-5 py-3.5 text-xs font-medium tracking-[0.04em] text-[#111111] hover:bg-[#F4F4F4] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
