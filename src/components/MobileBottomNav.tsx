import { Home, Leaf, Stethoscope, UserRound, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface MobileBottomNavProps {
  currentPath: string;
  isServicesCatalogOpen?: boolean;
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
  onOpenServicesCatalog: () => void;
  onNavigateConsultant: () => void;
  onNavigateContact: () => void;
}

export default function MobileBottomNav({
  currentPath,
  isServicesCatalogOpen = false,
  onNavigateHome,
  onNavigateAbout,
  onOpenServicesCatalog,
  onNavigateConsultant,
  onNavigateContact,
}: MobileBottomNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const isHomeRoute = currentPath === '/';
  const isServicesActive =
    isServicesCatalogOpen ||
    currentPath === '/services' ||
    currentPath.startsWith('/services/') ||
    currentPath.startsWith('/problems/');
  const isHomeActive = isHomeRoute && !isServicesCatalogOpen;
  const isAboutActive = currentPath === '/about' && !isServicesCatalogOpen;
  const isDoctorActive =
    (currentPath === '/consultant' || currentPath === '/doctor') && !isServicesCatalogOpen;
  const isContactActive = currentPath === '/contact' && !isServicesCatalogOpen;

  const items = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      active: isHomeActive,
      onClick: onNavigateHome,
    },
    {
      id: 'about',
      label: 'About',
      icon: Leaf,
      active: isAboutActive,
      onClick: onNavigateAbout,
    },
    {
      id: 'services',
      label: 'Services',
      icon: Stethoscope,
      active: isServicesActive,
      onClick: onOpenServicesCatalog,
    },
    {
      id: 'doctor',
      label: 'Doctor',
      icon: UserRound,
      active: isDoctorActive,
      onClick: onNavigateConsultant,
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: MapPin,
      active: isContactActive,
      onClick: onNavigateContact,
    },
  ] as const;

  const springTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.85 };

  return (
    <div className="md:hidden no-print fixed bottom-2.5 inset-x-3 z-[70] pointer-events-none pb-[env(safe-area-inset-bottom)]">
      <nav
        aria-label="Mobile Bottom Navigation"
        className="pointer-events-auto max-w-[440px] mx-auto rounded-full bg-white/96 backdrop-blur-md border border-[#1587A8]/22 shadow-[0_12px_32px_rgba(11,63,82,0.18)] px-1.5"
      >
        <div className="grid grid-cols-5 items-center h-[58px] gap-0.5">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                aria-current={item.active ? 'page' : undefined}
                aria-label={item.label}
                className={`relative flex flex-col items-center justify-center min-h-[48px] min-w-[44px] w-full h-[48px] gap-0.5 rounded-full transition-colors duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1587A8] ${
                  item.active
                    ? 'text-[#D4261C]'
                    : 'text-[#0B3F52]/75 hover:text-[#0B3F52] hover:bg-[#F4FAFC]'
                }`}
              >
                {item.active && (
                  <motion.span
                    layoutId="mobile-bottom-nav-pill"
                    transition={springTransition}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#FDF2F1]/95 border border-[#D4261C]/12"
                  />
                )}
                <Icon
                  className={`relative z-10 w-[19px] h-[19px] shrink-0 transition-transform duration-200 ${
                    item.active ? 'scale-105' : ''
                  }`}
                  strokeWidth={item.active ? 2.25 : 1.85}
                />
                <span
                  className={`relative z-10 text-[10px] leading-none tracking-tight whitespace-nowrap ${
                    item.active ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  {item.label}
                </span>
                {item.active && (
                  <motion.span
                    layoutId="mobile-bottom-nav-bar"
                    transition={springTransition}
                    aria-hidden="true"
                    className="absolute z-10 bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-[#D4261C]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
