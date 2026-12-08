import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface MobileSwipeRoute {
  path: string;
  label: string;
}

export const MOBILE_SWIPE_ROUTES: readonly MobileSwipeRoute[] = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/consultant', label: 'Doctor' },
  { path: '/contact', label: 'Contact' },
] as const;

export function getMobileSwipeRouteIndex(pathname: string): number {
  if (pathname === '/' || pathname === '') return 0;
  if (pathname === '/about') return 1;
  if (pathname === '/services') return 2;
  if (pathname === '/consultant' || pathname === '/doctor') return 3;
  if (pathname === '/contact') return 4;
  return -1;
}

interface MobileSwipePagerProps {
  currentPath: string;
  navDirection: -1 | 0 | 1;
  disabled?: boolean;
  onSwipeNavigate: (targetPath: string, direction: -1 | 1) => void;
  onSwipeBack: () => void;
  children: ReactNode;
}

function isInteractiveOrHorizontallyScrollable(
  startTarget: EventTarget | null,
  dx: number
): boolean {
  let el = startTarget instanceof HTMLElement ? startTarget : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const tag = el.tagName;
    if (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      tag === 'IFRAME' ||
      el.isContentEditable ||
      el.dataset.noPageSwipe === 'true' ||
      el.getAttribute('role') === 'dialog' ||
      el.getAttribute('aria-modal') === 'true'
    ) {
      return true;
    }

    // Yield to inner horizontal carousels/scroll tracks when they can scroll in this swipe direction
    if (el.scrollWidth > el.clientWidth + 6) {
      const style = window.getComputedStyle(el);
      const overflowX = style.overflowX;
      if (overflowX === 'auto' || overflowX === 'scroll') {
        const maxScrollLeft = el.scrollWidth - el.clientWidth;
        const swipingLeft = dx < 0;
        const swipingRight = dx > 0;
        if (swipingLeft && el.scrollLeft < maxScrollLeft - 2) {
          return true;
        }
        if (swipingRight && el.scrollLeft > 2) {
          return true;
        }
      }
    }

    el = el.parentElement;
  }
  return false;
}

export default function MobileSwipePager({
  currentPath,
  navDirection,
  disabled = false,
  onSwipeNavigate,
  onSwipeBack,
  children,
}: MobileSwipePagerProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const leftPillRef = useRef<HTMLDivElement | null>(null);
  const rightPillRef = useRef<HTMLDivElement | null>(null);
  const leftLabelRef = useRef<HTMLSpanElement | null>(null);
  const rightLabelRef = useRef<HTMLSpanElement | null>(null);

  const currentIndex = getMobileSwipeRouteIndex(currentPath);
  const prevRoute = currentIndex > 0 ? MOBILE_SWIPE_ROUTES[currentIndex - 1] : null;
  const nextRoute =
    currentIndex >= 0 && currentIndex < MOBILE_SWIPE_ROUTES.length - 1
      ? MOBILE_SWIPE_ROUTES[currentIndex + 1]
      : null;
  const isSubRoute = currentIndex === -1;

  // Keep latest props in refs so touch listeners stay attached smoothly without churn
  const stateRef = useRef({
    currentIndex,
    prevRoute,
    nextRoute,
    isSubRoute,
    disabled,
    onSwipeNavigate,
    onSwipeBack,
    prefersReducedMotion: Boolean(prefersReducedMotion),
  });
  stateRef.current = {
    currentIndex,
    prevRoute,
    nextRoute,
    isSubRoute,
    disabled,
    onSwipeNavigate,
    onSwipeBack,
    prefersReducedMotion: Boolean(prefersReducedMotion),
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let tracking = false;
    let lock: 'none' | 'horizontal' | 'vertical' = 'none';
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let startTime = 0;
    let lastTime = 0;
    let velocityX = 0;
    let startTarget: EventTarget | null = null;
    let activeDx = 0;
    let rafId: number | null = null;
    let resetTimerId: number | null = null;

    const clearResetTimer = () => {
      if (resetTimerId !== null) {
        window.clearTimeout(resetTimerId);
        resetTimerId = null;
      }
    };

    const hideEdgePills = () => {
      if (leftPillRef.current) {
        leftPillRef.current.style.opacity = '0';
        leftPillRef.current.style.transform = 'translate3d(-24px, -50%, 0) scale(0.92)';
      }
      if (rightPillRef.current) {
        rightPillRef.current.style.opacity = '0';
        rightPillRef.current.style.transform = 'translate3d(24px, -50%, 0) scale(0.92)';
      }
    };

    const clearTrackTransform = () => {
      if (trackRef.current) {
        trackRef.current.style.transition = '';
        trackRef.current.style.transform = '';
        trackRef.current.style.willChange = '';
      }
      hideEdgePills();
    };

    const applyVisualFrame = () => {
      rafId = null;
      const track = trackRef.current;
      if (!track) return;

      const { prevRoute: prev, nextRoute: next, isSubRoute: sub } = stateRef.current;
      const vw = Math.max(window.innerWidth, 320);
      const commitThreshold = Math.min(vw * 0.24, 96);

      const canGoPrev = Boolean(prev) || sub;
      const canGoNext = Boolean(next);

      let displayDx = activeDx;
      if ((activeDx > 0 && !canGoPrev) || (activeDx < 0 && !canGoNext)) {
        // Tactile Instagram-style rubber-band resistance at first/last page boundary
        displayDx = Math.sign(activeDx) * Math.min(48, Math.pow(Math.abs(activeDx), 0.78) * 1.4);
      } else {
        // Slight easing once past half screen width for fluid weight
        const abs = Math.abs(activeDx);
        displayDx = Math.sign(activeDx) * Math.min(vw * 0.68, abs * 0.92);
      }

      track.style.transition = 'none';
      track.style.willChange = 'transform';
      track.style.transform = `translate3d(${displayDx.toFixed(1)}px, 0, 0)`;

      const progress = Math.min(1, Math.abs(activeDx) / commitThreshold);
      const isReady = progress >= 1;

      if (activeDx > 14 && canGoPrev && leftPillRef.current && leftLabelRef.current) {
        leftLabelRef.current.textContent = sub ? 'Back' : prev?.label ?? '';
        const shift = -20 + progress * 20;
        leftPillRef.current.style.opacity = `${Math.min(1, progress * 1.15)}`;
        leftPillRef.current.style.transform = `translate3d(${shift.toFixed(1)}px, -50%, 0) scale(${
          isReady ? '1.03' : (0.94 + progress * 0.06).toFixed(3)
        })`;
        leftPillRef.current.dataset.ready = isReady ? 'true' : 'false';
        if (rightPillRef.current) rightPillRef.current.style.opacity = '0';
      } else if (activeDx < -14 && canGoNext && rightPillRef.current && rightLabelRef.current) {
        rightLabelRef.current.textContent = next?.label ?? '';
        const shift = 20 - progress * 20;
        rightPillRef.current.style.opacity = `${Math.min(1, progress * 1.15)}`;
        rightPillRef.current.style.transform = `translate3d(${shift.toFixed(1)}px, -50%, 0) scale(${
          isReady ? '1.03' : (0.94 + progress * 0.06).toFixed(3)
        })`;
        rightPillRef.current.dataset.ready = isReady ? 'true' : 'false';
        if (leftPillRef.current) leftPillRef.current.style.opacity = '0';
      } else {
        hideEdgePills();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      // Strictly mobile viewports (< md / 768px) & single-finger touch
      if (window.innerWidth >= 768 || stateRef.current.disabled || e.touches.length !== 1) {
        tracking = false;
        return;
      }

      const touch = e.touches[0];
      // Avoid interfering with iOS/Android OS system back-edge swipe in the outermost 12px
      if (touch.clientX < 10 || touch.clientX > window.innerWidth - 10) {
        tracking = false;
        return;
      }

      clearResetTimer();
      tracking = true;
      lock = 'none';
      startX = touch.clientX;
      startY = touch.clientY;
      lastX = touch.clientX;
      startTime = performance.now();
      lastTime = startTime;
      velocityX = 0;
      activeDx = 0;
      startTarget = e.target;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!tracking || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (lock === 'none') {
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX < 12 && absY < 12) return;

        // Vertical scroll ALWAYS wins unless clearly intentional horizontal swipe
        if (absY >= absX * 0.72) {
          lock = 'vertical';
          tracking = false;
          return;
        }

        // Yield cleanly to inner horizontal carousels, maps, dialogs, and inputs
        if (isInteractiveOrHorizontallyScrollable(startTarget, dx)) {
          lock = 'vertical';
          tracking = false;
          return;
        }

        lock = 'horizontal';
      }

      if (lock === 'horizontal') {
        // Prevent browser rubber-band scroll jitter while actively swiping pages horizontally
        if (e.cancelable) {
          e.preventDefault();
        }
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        velocityX = (touch.clientX - lastX) / dt;
        lastX = touch.clientX;
        lastTime = now;
        activeDx = dx;

        if (rafId === null) {
          rafId = window.requestAnimationFrame(applyVisualFrame);
        }
      }
    };

    const finishSwipe = (cancelled: boolean) => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }

      if (!tracking || lock !== 'horizontal') {
        tracking = false;
        lock = 'none';
        return;
      }

      tracking = false;
      lock = 'none';

      const track = trackRef.current;
      const {
        prevRoute: prev,
        nextRoute: next,
        isSubRoute: sub,
        onSwipeNavigate: go,
        onSwipeBack: goBack,
        prefersReducedMotion: reduced,
      } = stateRef.current;

      const vw = Math.max(window.innerWidth, 320);
      const commitThreshold = Math.min(vw * 0.24, 96);
      const elapsed = Math.max(1, performance.now() - startTime);
      const avgVelocity = activeDx / elapsed;
      const effectiveVelocity = Math.abs(velocityX) > 0.15 ? velocityX : avgVelocity;

      const isFastFlickLeft = effectiveVelocity < -0.4 && activeDx < -36;
      const isFastFlickRight = effectiveVelocity > 0.4 && activeDx > 36;

      const shouldGoNext = !cancelled && Boolean(next) && (activeDx <= -commitThreshold || isFastFlickLeft);
      const shouldGoPrev =
        !cancelled && (Boolean(prev) || sub) && (activeDx >= commitThreshold || isFastFlickRight);

      hideEdgePills();

      if (shouldGoNext && next) {
        if (track && !reduced) {
          track.style.transition = 'transform 170ms cubic-bezier(0.22, 1, 0.36, 1)';
          track.style.transform = `translate3d(${-Math.min(vw * 0.5, 220)}px, 0, 0)`;
          resetTimerId = window.setTimeout(() => {
            clearTrackTransform();
            go(next.path, 1);
          }, 125);
        } else {
          clearTrackTransform();
          go(next.path, 1);
        }
        return;
      }

      if (shouldGoPrev) {
        if (track && !reduced) {
          track.style.transition = 'transform 170ms cubic-bezier(0.22, 1, 0.36, 1)';
          track.style.transform = `translate3d(${Math.min(vw * 0.5, 220)}px, 0, 0)`;
          resetTimerId = window.setTimeout(() => {
            clearTrackTransform();
            if (sub) {
              goBack();
            } else if (prev) {
              go(prev.path, -1);
            }
          }, 125);
        } else {
          clearTrackTransform();
          if (sub) {
            goBack();
          } else if (prev) {
            go(prev.path, -1);
          }
        }
        return;
      }

      // Snap smoothly back to resting position and release transform
      if (track) {
        track.style.transition = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translate3d(0px, 0, 0)';
        resetTimerId = window.setTimeout(() => {
          clearTrackTransform();
        }, 270);
      }
    };

    const handleTouchEnd = () => finishSwipe(false);
    const handleTouchCancel = () => finishSwipe(true);

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    container.addEventListener('touchcancel', handleTouchCancel, { passive: true });

    return () => {
      clearResetTimer();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      container.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, []);

  // Ensure transform is always clean on route change
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transition = '';
      trackRef.current.style.transform = '';
      trackRef.current.style.willChange = '';
    }
  }, [currentPath]);

  const isMobileViewport = typeof window !== 'undefined' && window.innerWidth < 768;
  const slideOffset = !prefersReducedMotion && isMobileViewport && navDirection !== 0 ? navDirection * 56 : 0;

  return (
    <div ref={containerRef} className="relative flex-1 w-full">
      {/* Left Edge Instagram-Style Swipe Destination Indicator (Mobile Only) */}
      <div
        ref={leftPillRef}
        aria-hidden="true"
        data-ready="false"
        style={{
          opacity: 0,
          transform: 'translate3d(-24px, -50%, 0) scale(0.92)',
        }}
        className="md:hidden no-print pointer-events-none fixed left-3 top-1/2 z-[68] inline-flex items-center gap-1.5 pl-2.5 pr-3.5 py-2 rounded-full bg-white/96 backdrop-blur-md text-[#0B3F52] border border-[#1587A8]/25 shadow-[0_10px_28px_rgba(11,63,82,0.22)] data-[ready=true]:bg-[#0B3F52] data-[ready=true]:text-white data-[ready=true]:border-[#0B3F52] transition-[background-color,color,border-color] duration-150"
      >
        <ChevronLeft className="w-4 h-4 shrink-0" />
        <span ref={leftLabelRef} className="text-xs font-semibold tracking-tight whitespace-nowrap" />
      </div>

      {/* Right Edge Instagram-Style Swipe Destination Indicator (Mobile Only) */}
      <div
        ref={rightPillRef}
        aria-hidden="true"
        data-ready="false"
        style={{
          opacity: 0,
          transform: 'translate3d(24px, -50%, 0) scale(0.92)',
        }}
        className="md:hidden no-print pointer-events-none fixed right-3 top-1/2 z-[68] inline-flex items-center gap-1.5 pl-3.5 pr-2.5 py-2 rounded-full bg-white/96 backdrop-blur-md text-[#0B3F52] border border-[#1587A8]/25 shadow-[0_10px_28px_rgba(11,63,82,0.22)] data-[ready=true]:bg-[#D4261C] data-[ready=true]:text-white data-[ready=true]:border-[#D4261C] transition-[background-color,color,border-color] duration-150"
      >
        <span ref={rightLabelRef} className="text-xs font-semibold tracking-tight whitespace-nowrap" />
        <ChevronRight className="w-4 h-4 shrink-0" />
      </div>

      {/* Live 1:1 Gesture Track */}
      <div ref={trackRef} className="w-full">
        <motion.div
          key={currentPath}
          initial={
            prefersReducedMotion
              ? false
              : slideOffset !== 0
                ? { x: slideOffset, opacity: 0.45 }
                : { opacity: 0 }
          }
          animate={{ x: 0, opacity: 1 }}
          transition={
            slideOffset !== 0
              ? { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
          }
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
