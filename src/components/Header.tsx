import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, ChevronDown } from 'lucide-react';
import type { ServiceId } from '../types/clinic';
import type { ProblemSlug } from '../data/servicesAndProblems';
import ServicesCatalogMenu from './ServicesCatalogMenu';

interface HeaderProps {
  currentPath: string;
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
  onNavigateServicesPage: () => void;
  onNavigateService: (serviceId: ServiceId) => void;
  onNavigateProblem: (problemSlug: ProblemSlug, focusSymptom?: string) => void;
  onNavigateConsultant: () => void;
  onNavigateContact: () => void;
  onBookAppointment: () => void;
}

type NavItem =
  | { label: string; kind: 'home' }
  | { label: string; kind: 'about' }
  | { label: string; kind: 'services' }
  | { label: string; kind: 'consultant' }
  | { label: string; kind: 'contact' };

const NAV_LINKS: NavItem[] = [
  { label: 'Home', kind: 'home' },
  { label: 'About Us', kind: 'about' },
  { label: 'Our Services', kind: 'services' },
  { label: 'Our Consultant', kind: 'consultant' },
  { label: 'Contact Us', kind: 'contact' },
];

export default function Header({
  currentPath,
  onNavigateHome,
  onNavigateAbout,
  onNavigateServicesPage,
  onNavigateService,
  onNavigateProblem,
  onNavigateConsultant,
  onNavigateContact,
  onBookAppointment,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsCatalogOpen(false);
  }, [currentPath]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDesktopCatalog = () => {
    clearCloseTimer();
    setIsCatalogOpen(true);
  };

  const scheduleCloseDesktopCatalog = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsCatalogOpen(false);
    }, 170);
  };

  const handleNavClick = (item: NavItem) => {
    clearCloseTimer();
    setIsCatalogOpen(false);
    if (item.kind === 'services') {
      onNavigateServicesPage();
    } else if (item.kind === 'home') {
      onNavigateHome();
    } else if (item.kind === 'about') {
      onNavigateAbout();
    } else if (item.kind === 'consultant') {
      onNavigateConsultant();
    } else if (item.kind === 'contact') {
      onNavigateContact();
    }
  };

  const isHomeActive = currentPath === '/';
  const isAboutActive = currentPath === '/about';
  const isServicesActive =
    currentPath === '/services' ||
    currentPath.startsWith('/services/') ||
    currentPath.startsWith('/problems/');
  const isConsultantActive = currentPath === '/consultant' || currentPath === '/doctor';
  const isContactActive = currentPath === '/contact';
  const isAppointmentActive = currentPath === '/appointment';

  return (
    <>
      {/* Hidden on mobile (< md) where bottom icon navbar handles navigation; sleek floating pill on tablet & desktop */}
      <header className="hidden md:block no-print fixed top-3 inset-x-0 z-50 pointer-events-none">
        <div
          className={`pointer-events-auto w-[94%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto h-[44px] xl:h-[46px] px-4 md:px-5 lg:px-6 xl:px-7 rounded-full backdrop-blur-md flex items-center justify-between gap-2 lg:gap-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isScrolled || isCatalogOpen
              ? 'bg-white/97 border border-[#1587A8]/25 shadow-[0_12px_32px_rgba(11,63,82,0.16)]'
              : 'bg-white/92 border border-[#1587A8]/18 shadow-[0_6px_22px_rgba(11,63,82,0.10)]'
          }`}
        >
          {/* Navigation Links in Original Order (No Logo Inside Navbar) */}
          <nav
            className="flex items-center gap-3 md:gap-4 lg:gap-5 xl:gap-7 shrink-0"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                (item.kind === 'home' && isHomeActive && !isCatalogOpen) ||
                (item.kind === 'about' && isAboutActive) ||
                (item.kind === 'services' && (isServicesActive || isCatalogOpen)) ||
                (item.kind === 'consultant' && isConsultantActive) ||
                (item.kind === 'contact' && isContactActive);

              const linkBaseClass = `inline-flex items-center gap-1 py-1 text-[11.5px] md:text-[12px] lg:text-[12.5px] xl:text-[13px] whitespace-nowrap shrink-0 relative transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8] rounded after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-[#D4261C] after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.16,1,0.3,1)] after:origin-center ${
                isActive
                  ? 'text-[#D4261C] font-semibold after:scale-x-100'
                  : 'text-[#0B3F52] font-medium hover:text-[#D4261C] after:scale-x-0 hover:after:scale-x-100'
              }`;

              if (item.kind === 'services') {
                return (
                  <div
                    key={item.label}
                    className="relative flex items-center h-[44px] xl:h-[46px]"
                    onMouseEnter={openDesktopCatalog}
                    onMouseLeave={scheduleCloseDesktopCatalog}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavClick(item)}
                      aria-expanded={isCatalogOpen}
                      aria-haspopup="true"
                      className={linkBaseClass}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isCatalogOpen ? 'rotate-180 text-[#D4261C]' : ''
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={linkBaseClass}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Zone: Primary Book Appointment Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsCatalogOpen(false);
                onBookAppointment();
              }}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 lg:px-4 xl:px-5 py-1.5 text-[11px] lg:text-[11.5px] xl:text-[12px] font-semibold text-white rounded-full transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[0.5px] hover:shadow-[0_6px_16px_rgba(212,38,28,0.28)] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D4261C] ${
                isAppointmentActive
                  ? 'bg-[#B01D15] hover:bg-[#9E1A13]'
                  : 'bg-[#D4261C] hover:bg-[#B01D15]'
              }`}
            >
              <CalendarCheck className="w-3 h-3 xl:w-3.5 xl:h-3.5 text-white" />
              Book Appointment
            </button>
          </div>
        </div>
      </header>

      {/* Desktop & Tablet Full-Width Mega-Menu Services & Conditions Catalog */}
      <ServicesCatalogMenu
        isOpen={isCatalogOpen}
        mode="desktop"
        onClose={() => setIsCatalogOpen(false)}
        onNavigateServicesPage={onNavigateServicesPage}
        onNavigateService={onNavigateService}
        onNavigateProblem={onNavigateProblem}
        onBookAppointment={onBookAppointment}
        onMouseEnterDesktop={clearCloseTimer}
        onMouseLeaveDesktop={scheduleCloseDesktopCatalog}
      />
    </>
  );
}
