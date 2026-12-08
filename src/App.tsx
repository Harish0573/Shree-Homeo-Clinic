import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import MobileBottomNav from './components/MobileBottomNav';
import HeroSection from './components/HeroSection';
import AboutAndServices from './components/AboutAndServices';
import ConsultantAndWhyUs from './components/ConsultantAndWhyUs';
import ClinicalReels from './components/ClinicalReels';
import PatientTestimonials from './components/PatientTestimonials';
import ClinicGallery from './components/ClinicGallery';
import HomeFaqSection from './components/HomeFaqSection';
import ContactAndFooter from './components/ContactAndFooter';
import AboutPage from './pages/AboutPage';
import DoctorPage from './pages/DoctorPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ProblemDetailPage from './pages/ProblemDetailPage';
import AppointmentPage from './pages/AppointmentPage';
import ServicesCatalogMenu from './components/ServicesCatalogMenu';
import FloatingSideActions from './components/FloatingSideActions';
import MobileSwipePager, { getMobileSwipeRouteIndex } from './components/MobileSwipePager';
import {
  CORE_SERVICES,
  type AppointmentRecord,
  type CaseHistoryRecord,
  type ServiceId,
} from './types/clinic';
import type { ProblemSlug } from './data/servicesAndProblems';

type WorkflowTab = 'appointment' | 'case-history';

const STORAGE_APPOINTMENTS_KEY = 'shree_homeo_appointments_v1';
const STORAGE_CASES_KEY = 'shree_homeo_case_histories_v1';

function readStoredList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const pendingSectionRef = useRef<string | null>(null);

  const [activeTab, setActiveTab] = useState<WorkflowTab>('appointment');
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string>(
    CORE_SERVICES[0].title
  );
  const [preLinkedCaseId, setPreLinkedCaseId] = useState<string>('');
  const [prefillPatient, setPrefillPatient] = useState<{
    fullName: string;
    phone: string;
    age: string;
    gender: string;
  } | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);
  const [mobileServicesCatalogOpen, setMobileServicesCatalogOpen] = useState(false);
  const [navDirection, setNavDirection] = useState<-1 | 0 | 1>(0);
  const [swipeCommitPath, setSwipeCommitPath] = useState<string | null>(null);
  const lastPrimaryPathRef = useRef<string>('/');

  useEffect(() => {
    if (getMobileSwipeRouteIndex(location.pathname) !== -1) {
      lastPrimaryPathRef.current =
        location.pathname === '/doctor' ? '/consultant' : location.pathname;
    }
  }, [location.pathname]);

  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    readStoredList<AppointmentRecord>(STORAGE_APPOINTMENTS_KEY)
  );
  const [caseHistories, setCaseHistories] = useState<CaseHistoryRecord[]>(() =>
    readStoredList<CaseHistoryRecord>(STORAGE_CASES_KEY)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_APPOINTMENTS_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [appointments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CASES_KEY, JSON.stringify(caseHistories));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [caseHistories]);

  useEffect(() => {
    let frameId: number | null = null;
    const updateScrollState = () => {
      frameId = null;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setShowScrollTop(scrollY > 360);
      setScrollProgress(Math.min(1, Math.max(0, scrollY / maxScroll)));
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => {
      setGmpQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Scroll cleanly to target section or page top immediately on route change
  useEffect(() => {
    const targetSection = pendingSectionRef.current;
    if (location.pathname === '/' && targetSection) {
      pendingSectionRef.current = null;
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
    setScrollProgress(0);
    setShowScrollTop(false);
  }, [location.pathname, location.search, prefersReducedMotion]);

  const navigateWithDirection = useCallback(
    (targetPath: string, explicitDirection?: -1 | 0 | 1) => {
      if (typeof explicitDirection === 'number') {
        setNavDirection(explicitDirection);
      } else {
        const currentIdx = getMobileSwipeRouteIndex(location.pathname);
        const targetIdx = getMobileSwipeRouteIndex(targetPath);
        if (currentIdx !== -1 && targetIdx !== -1 && currentIdx !== targetIdx) {
          setNavDirection(targetIdx > currentIdx ? 1 : -1);
        } else {
          setNavDirection(0);
        }
      }
      navigate(targetPath);
    },
    [location.pathname, navigate]
  );

  const handleMobileSwipeNavigate = useCallback(
    (targetPath: string, direction: -1 | 0 | 1) => {
      pendingSectionRef.current = null;
      setMobileServicesCatalogOpen(false);
      navigateWithDirection(targetPath, direction);
    },
    [navigateWithDirection]
  );

  const handleMobileSwipeBack = useCallback(() => {
    pendingSectionRef.current = null;
    setMobileServicesCatalogOpen(false);
    setNavDirection(-1);
    if (
      location.pathname.startsWith('/services/') ||
      location.pathname.startsWith('/problems/')
    ) {
      navigate('/services');
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }, [location.pathname, navigate]);

  const navigateHome = useCallback(() => {
    pendingSectionRef.current = null;
    setMobileServicesCatalogOpen(false);
    if (location.pathname !== '/') {
      navigateWithDirection('/');
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [location.pathname, navigateWithDirection, prefersReducedMotion]);

  const navigateAbout = useCallback(() => {
    pendingSectionRef.current = null;
    setMobileServicesCatalogOpen(false);
    if (location.pathname !== '/about') {
      navigateWithDirection('/about');
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [location.pathname, navigateWithDirection, prefersReducedMotion]);

  const navigateConsultant = useCallback(() => {
    pendingSectionRef.current = null;
    setMobileServicesCatalogOpen(false);
    if (location.pathname !== '/consultant' && location.pathname !== '/doctor') {
      navigateWithDirection('/consultant');
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [location.pathname, navigateWithDirection, prefersReducedMotion]);

  const navigateContact = useCallback(() => {
    pendingSectionRef.current = null;
    setMobileServicesCatalogOpen(false);
    if (location.pathname !== '/contact') {
      navigateWithDirection('/contact');
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [location.pathname, navigateWithDirection, prefersReducedMotion]);

  const navigateServicesPage = useCallback(() => {
    pendingSectionRef.current = null;
    setMobileServicesCatalogOpen(false);
    if (location.pathname !== '/services') {
      navigateWithDirection('/services');
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [location.pathname, navigateWithDirection, prefersReducedMotion]);

  const navigateService = useCallback(
    (serviceId: ServiceId) => {
      pendingSectionRef.current = null;
      setMobileServicesCatalogOpen(false);
      const target = `/services/${serviceId}`;
      if (location.pathname !== target) {
        navigate(target);
      } else {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [location.pathname, navigate, prefersReducedMotion]
  );

  const navigateProblem = useCallback(
    (problemSlug: ProblemSlug, focusSymptom?: string) => {
      pendingSectionRef.current = null;
      setMobileServicesCatalogOpen(false);
      const query = focusSymptom ? `?focus=${encodeURIComponent(focusSymptom)}` : '';
      const target = `/problems/${problemSlug}${query}`;
      if (`${location.pathname}${location.search}` !== target) {
        navigate(target);
      } else {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [location.pathname, location.search, navigate, prefersReducedMotion]
  );

  const navigateHomeSection = useCallback(
    (sectionId: string) => {
      setMobileServicesCatalogOpen(false);
      if (sectionId === 'contact') {
        navigateContact();
        return;
      }
      if (sectionId === 'services') {
        navigateServicesPage();
        return;
      }
      if (location.pathname === '/') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      } else {
        pendingSectionRef.current = sectionId;
        navigate('/');
      }
    },
    [location.pathname, navigate, navigateContact, navigateServicesPage, prefersReducedMotion]
  );

  const openAppointmentPage = useCallback(
    (tab: WorkflowTab = 'appointment', serviceTitle?: string) => {
      pendingSectionRef.current = null;
      setMobileServicesCatalogOpen(false);
      setActiveTab(tab);
      if (serviceTitle) {
        setSelectedServiceTitle(serviceTitle);
      }
      if (location.pathname !== '/appointment') {
        navigate('/appointment');
      } else {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [location.pathname, navigate, prefersReducedMotion]
  );

  const scrollToClinicalWorkflow = useCallback(
    (tab: WorkflowTab) => {
      openAppointmentPage(tab);
    },
    [openAppointmentPage]
  );

  const handleSelectServiceForBooking = useCallback(
    (serviceTitle: string) => {
      openAppointmentPage('appointment', serviceTitle);
    },
    [openAppointmentPage]
  );

  const handleBookFromDoctorPage = useCallback(
    (serviceTitle?: string) => {
      openAppointmentPage('appointment', serviceTitle);
    },
    [openAppointmentPage]
  );

  const handleAddAppointment = (record: AppointmentRecord) => {
    setAppointments((prev) => [record, ...prev]);
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveCaseHistory = (record: CaseHistoryRecord) => {
    setCaseHistories((prev) => [record, ...prev]);
  };

  const handleAttachCaseToAppointment = (caseId: string) => {
    setPreLinkedCaseId(caseId);
    scrollToClinicalWorkflow('appointment');
  };

  const handleOpenCaseHistoryForPatient = (patient: {
    fullName: string;
    phone: string;
    age: string;
    gender: string;
  }) => {
    setPrefillPatient(patient);
    scrollToClinicalWorkflow('case-history');
  };

  const homeContent = (
    <>
      {/* Section 2: Full-Screen Reference Hero with Refined Scale & Exact Logo Palette */}
      <HeroSection
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateContact={navigateContact}
      />

      {/* Section 3 (Open Editorial About) & Section 4 (Editorial Services + All 11 Health Conditions) */}
      <AboutAndServices
        onSelectServiceForBooking={handleSelectServiceForBooking}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateServicesPage={navigateServicesPage}
        onNavigateService={navigateService}
      />

      {/* Section 5 (Full-Width Consultant Spread) & Section 6 (Borderless Why Choose Us) */}
      <ConsultantAndWhyUs
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onViewDoctorProfile={navigateConsultant}
      />

      {/* Interactive Wellness Reels Showcase */}
      <ClinicalReels onSelectServiceForBooking={handleSelectServiceForBooking} />

      {/* Patient Experiences & Recovery Testimonials */}
      <PatientTestimonials />

      {/* Irregular Art-Directed Clinic Gallery */}
      <ClinicGallery />

      {/* Section 7: Frequently Asked Questions Accordion */}
      <HomeFaqSection
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
      />

      {/* Quiet Clinical Footer */}
      <ContactAndFooter
        footerOnly
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );

  const aboutContent = (
    <>
      <AboutPage
        onNavigateHome={navigateHome}
        onNavigateConsultant={navigateConsultant}
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHomeSection={navigateHomeSection}
      />
      <ContactAndFooter
        footerOnly
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );

  const doctorContent = (
    <>
      <DoctorPage
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onBookAppointment={handleBookFromDoctorPage}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHomeSection={navigateHomeSection}
      />
      <ContactAndFooter
        footerOnly
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );

  const contactContent = (
    <>
      <ContactPage
        onNavigateHome={navigateHome}
        onNavigateConsultant={navigateConsultant}
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
      />
      <ContactAndFooter
        footerOnly
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );

  const servicesCatalogContent = (
    <>
      <ServicesPage
        onNavigateHome={navigateHome}
        onNavigateService={navigateService}
        onNavigateProblem={navigateProblem}
        onBookAppointment={handleBookFromDoctorPage}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
      />
      <ContactAndFooter
        footerOnly
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );

  const serviceDetailContent = (
    <>
      <ServiceDetailPage
        onNavigateHome={navigateHome}
        onNavigateServicesSection={navigateServicesPage}
        onNavigateService={navigateService}
        onNavigateProblem={navigateProblem}
        onBookAppointment={handleSelectServiceForBooking}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
      />
      <ContactAndFooter
        footerOnly
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );

  const problemDetailContent = (
    <>
      <ProblemDetailPage
        onNavigateHome={navigateHome}
        onNavigateServicesSection={navigateServicesPage}
        onNavigateService={navigateService}
        onNavigateProblem={navigateProblem}
        onBookAppointment={handleSelectServiceForBooking}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
      />
      <ContactAndFooter
        footerOnly
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
        onOpenCaseHistory={() => scrollToClinicalWorkflow('case-history')}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );

  const appointmentPageContent = (
    <>
      <AppointmentPage
        initialTab={activeTab}
        selectedServiceTitle={selectedServiceTitle}
        appointments={appointments}
        caseHistories={caseHistories}
        preLinkedCaseId={preLinkedCaseId}
        prefillPatient={prefillPatient}
        onNavigateHome={navigateHome}
        onAddAppointment={handleAddAppointment}
        onDeleteAppointment={handleDeleteAppointment}
        onSaveCaseHistory={handleSaveCaseHistory}
        onAttachCaseToAppointment={handleAttachCaseToAppointment}
        onOpenCaseHistoryForPatient={handleOpenCaseHistoryForPatient}
      />
      <ContactAndFooter
        footerOnly
        onBookAppointment={() => openAppointmentPage('appointment')}
        onOpenCaseHistory={() => openAppointmentPage('case-history')}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );

  const scrollRingRadius = 19;
  const scrollRingCircumference = 2 * Math.PI * scrollRingRadius;
  const scrollRingOffset = scrollRingCircumference * (1 - scrollProgress);

  const renderMobileSwipePage = (targetPath: string) => {
    if (targetPath === '/about') return aboutContent;
    if (targetPath === '/services') return servicesCatalogContent;
    if (targetPath === '/consultant' || targetPath === '/doctor') return doctorContent;
    if (targetPath === '/contact') return contactContent;
    return homeContent;
  };

  const mobileBackFallbackPath =
    location.pathname.startsWith('/services/') || location.pathname.startsWith('/problems/')
      ? '/services'
      : lastPrimaryPathRef.current || '/';

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#0B3F52] flex flex-col pb-[82px] md:pb-0">
      {/* Subtle Top Page Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 inset-x-0 h-[2.5px] z-[65] pointer-events-none bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#1587A8] via-[#1587A8] to-[#D4261C] transition-opacity duration-300"
          style={{
            transform: `scaleX(${scrollProgress})`,
            opacity: scrollProgress > 0.01 ? 1 : 0,
          }}
        />
      </div>

      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Section 1: Floating Pill Header with Services & Conditions Mega-Menu Catalog */}
      <Header
        currentPath={location.pathname}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateServicesPage={navigateServicesPage}
        onNavigateService={navigateService}
        onNavigateProblem={navigateProblem}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
        onBookAppointment={() => openAppointmentPage('appointment')}
      />

      <main className="flex-1 w-full">
        <MobileSwipePager
          currentPath={location.pathname}
          navDirection={navDirection}
          disabled={mobileServicesCatalogOpen}
          renderPageForPath={renderMobileSwipePage}
          backFallbackPath={mobileBackFallbackPath}
          onSwipeCommitStart={setSwipeCommitPath}
          onSwipeNavigate={handleMobileSwipeNavigate}
          onSwipeBack={handleMobileSwipeBack}
        >
          <Routes location={location}>
            <Route path="/" element={homeContent} />
            <Route path="/about" element={aboutContent} />
            <Route path="/consultant" element={doctorContent} />
            <Route path="/doctor" element={doctorContent} />
            <Route path="/contact" element={contactContent} />
            <Route path="/appointment" element={appointmentPageContent} />
            <Route path="/services" element={servicesCatalogContent} />
            <Route path="/services/:serviceId" element={serviceDetailContent} />
            <Route path="/problems/:problemSlug" element={problemDetailContent} />
            <Route path="*" element={homeContent} />
          </Routes>
        </MobileSwipePager>
      </main>

      {/* Mobile Slide-Up Services & Conditions Catalog Sheet */}
      <ServicesCatalogMenu
        isOpen={mobileServicesCatalogOpen}
        mode="mobile"
        onClose={() => setMobileServicesCatalogOpen(false)}
        onNavigateServicesPage={navigateServicesPage}
        onNavigateService={navigateService}
        onNavigateProblem={navigateProblem}
        onBookAppointment={() => scrollToClinicalWorkflow('appointment')}
      />

      {/* Fixed Floating Left-Edge Quick WhatsApp & Call Icons */}
      <FloatingSideActions />

      {/* Fixed Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        currentPath={swipeCommitPath ?? location.pathname}
        isServicesCatalogOpen={mobileServicesCatalogOpen}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onOpenServicesCatalog={() => setMobileServicesCatalogOpen((prev) => !prev)}
        onNavigateConsultant={navigateConsultant}
        onNavigateContact={navigateContact}
      />

      {/* Polished Animated Floating Back-to-Top Scroll Button with Live Progress Ring */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-to-top-btn"
            type="button"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
              })
            }
            aria-label="Scroll back to top"
            className="no-print group fixed bottom-[86px] md:bottom-6 right-3.5 md:right-6 z-40 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md text-[#0B3F52] shadow-[0_8px_26px_rgba(11,63,82,0.16)] hover:bg-[#0B3F52] hover:text-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(11,63,82,0.24)] active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1587A8]"
          >
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 44 44"
              aria-hidden="true"
            >
              <circle
                cx="22"
                cy="22"
                r={scrollRingRadius}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeWidth="2.2"
              />
              <circle
                cx="22"
                cy="22"
                r={scrollRingRadius}
                fill="none"
                stroke="#D4261C"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray={scrollRingCircumference}
                strokeDashoffset={scrollRingOffset}
                className="transition-[stroke-dashoffset] duration-100 ease-out group-hover:stroke-[#91DCF2]"
              />
            </svg>
            <ArrowUp className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
