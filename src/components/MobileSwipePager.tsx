import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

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
  renderPageForPath: (path: string) => ReactNode;
  backFallbackPath: string;
  onSwipeCommitStart?: (targetPath: string | null) => void;
  onSwipeNavigate: (targetPath: string, direction: -1 | 0 | 1) => void;
  onSwipeBack: () => void;
  children: ReactNode;
}

interface ActivePreviewState {
  side: 'prev' | 'next';
  targetPath: string;
  isBackGesture: boolean;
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

    // Yield to inner horizontal carousels/scroll tracks while they still have scroll room in this direction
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

function scrollInstantToTop() {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  window.requestAnimationFrame(() => {
    html.style.scrollBehavior = prevBehavior;
  });
}

export default function MobileSwipePager({
  currentPath,
  navDirection,
  disabled = false,
  renderPageForPath,
  backFallbackPath,
  onSwipeCommitStart,
  onSwipeNavigate,
  onSwipeBack,
  children,
}: MobileSwipePagerProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const adjacentPaneRef = useRef<HTMLDivElement | null>(null);
  const dimScrimRef = useRef<HTMLDivElement | null>(null);

  const [activePreview, setActivePreview] = useState<ActivePreviewState | null>(null);
  const [suppressRouteAnim, setSuppressRouteAnim] = useState(false);

  // Live drag refs kept outside React render cycle for 60-120fps tracking
  const liveDragRef = useRef<{
    dx: number;
    side: 'prev' | 'next' | null;
    committing: boolean;
  }>({
    dx: 0,
    side: null,
    committing: false,
  });

  const currentIndex = getMobileSwipeRouteIndex(currentPath);
  const prevRoute = currentIndex > 0 ? MOBILE_SWIPE_ROUTES[currentIndex - 1] : null;
  const nextRoute =
    currentIndex >= 0 && currentIndex < MOBILE_SWIPE_ROUTES.length - 1
      ? MOBILE_SWIPE_ROUTES[currentIndex + 1]
      : null;
  const isSubRoute = currentIndex === -1;

  const stateRef = useRef({
    currentPath,
    currentIndex,
    prevRoute,
    nextRoute,
    isSubRoute,
    backFallbackPath,
    disabled,
    onSwipeCommitStart,
    onSwipeNavigate,
    onSwipeBack,
    prefersReducedMotion: Boolean(prefersReducedMotion),
  });
  stateRef.current = {
    currentPath,
    currentIndex,
    prevRoute,
    nextRoute,
    isSubRoute,
    backFallbackPath,
    disabled,
    onSwipeCommitStart,
    onSwipeNavigate,
    onSwipeBack,
    prefersReducedMotion: Boolean(prefersReducedMotion),
  };

  // Immediately position the newly mounted adjacent page pane at its exact live drag coordinate
  // before the browser paints, preventing even a single frame of misalignment.
  useLayoutEffect(() => {
    const pane = adjacentPaneRef.current;
    if (!pane || !activePreview) return;

    const vw = Math.max(window.innerWidth, 320);
    const { dx, committing } = liveDragRef.current;
    if (committing) return;

    const clampedDx =
      activePreview.side === 'next'
        ? Math.max(-vw, Math.min(0, dx))
        : Math.min(vw, Math.max(0, dx));
    const paneX = activePreview.side === 'next' ? vw + clampedDx : -vw + clampedDx;

    pane.style.transition = 'none';
    pane.style.willChange = 'transform';
    pane.style.transform = `translate3d(${paneX.toFixed(1)}px, 0, 0)`;
  }, [activePreview]);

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
    let mountedSide: 'prev' | 'next' | null = null;
    let rafId: number | null = null;
    let settleTimerId: number | null = null;
    let cleanupRaf1: number | null = null;
    let cleanupRaf2: number | null = null;

    const clearPendingTimers = () => {
      if (settleTimerId !== null) {
        window.clearTimeout(settleTimerId);
        settleTimerId = null;
      }
      if (cleanupRaf1 !== null) {
        window.cancelAnimationFrame(cleanupRaf1);
        cleanupRaf1 = null;
      }
      if (cleanupRaf2 !== null) {
        window.cancelAnimationFrame(cleanupRaf2);
        cleanupRaf2 = null;
      }
    };

    const resetAllVisuals = () => {
      liveDragRef.current = { dx: 0, side: null, committing: false };
      mountedSide = null;
      if (trackRef.current) {
        trackRef.current.style.transition = '';
        trackRef.current.style.transform = '';
        trackRef.current.style.willChange = '';
      }
      if (adjacentPaneRef.current) {
        adjacentPaneRef.current.style.transition = '';
        adjacentPaneRef.current.style.transform = '';
        adjacentPaneRef.current.style.willChange = '';
      }
      if (dimScrimRef.current) {
        dimScrimRef.current.style.transition = '';
        dimScrimRef.current.style.opacity = '0';
      }
      setActivePreview(null);
      stateRef.current.onSwipeCommitStart?.(null);
    };

    const syncMountedNeighbor = (dx: number) => {
      const { prevRoute: prev, nextRoute: next, isSubRoute: sub, backFallbackPath: backPath } =
        stateRef.current;

      if (dx < -4 && next) {
        if (mountedSide !== 'next') {
          mountedSide = 'next';
          liveDragRef.current.side = 'next';
          setActivePreview({
            side: 'next',
            targetPath: next.path,
            isBackGesture: false,
          });
        }
      } else if (dx > 4 && (prev || sub)) {
        if (mountedSide !== 'prev') {
          mountedSide = 'prev';
          liveDragRef.current.side = 'prev';
          setActivePreview({
            side: 'prev',
            targetPath: sub ? backPath : prev!.path,
            isBackGesture: sub,
          });
        }
      }
    };

    const applyDualPageFrame = () => {
      rafId = null;
      const track = trackRef.current;
      if (!track) return;

      const { prevRoute: prev, nextRoute: next, isSubRoute: sub } = stateRef.current;
      const vw = Math.max(window.innerWidth, 320);

      const canGoPrev = Boolean(prev) || sub;
      const canGoNext = Boolean(next);

      let displayDx = activeDx;
      let hasAdjacentTarget = false;

      if ((activeDx > 0 && !canGoPrev) || (activeDx < 0 && !canGoNext)) {
        // Authentic iOS/Instagram rubber-band edge resistance at first/last page boundary
        displayDx = Math.sign(activeDx) * Math.min(46, Math.pow(Math.abs(activeDx), 0.78) * 1.35);
      } else {
        // Exact 1:1 finger tracking so both pages stay physically glued edge-to-edge
        displayDx = Math.max(-vw, Math.min(vw, activeDx));
        hasAdjacentTarget = true;
      }

      liveDragRef.current.dx = displayDx;

      // Move current page smoothly 1:1 with finger
      track.style.transition = 'none';
      track.style.willChange = 'transform';
      track.style.transform = `translate3d(${displayDx.toFixed(1)}px, 0, 0)`;

      // Move incoming adjacent page right beside it with zero gap
      const pane = adjacentPaneRef.current;
      if (pane && hasAdjacentTarget && mountedSide) {
        const paneX = mountedSide === 'next' ? vw + displayDx : -vw + displayDx;
        pane.style.transition = 'none';
        pane.style.willChange = 'transform';
        pane.style.transform = `translate3d(${paneX.toFixed(1)}px, 0, 0)`;
      }

      // Subtle Instagram-style depth scrim over outgoing page as incoming page glides in
      if (dimScrimRef.current) {
        const progress = hasAdjacentTarget ? Math.min(1, Math.abs(displayDx) / vw) : 0;
        dimScrimRef.current.style.transition = 'none';
        dimScrimRef.current.style.opacity = `${(progress * 0.14).toFixed(3)}`;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (
        window.innerWidth >= 768 ||
        stateRef.current.disabled ||
        liveDragRef.current.committing ||
        e.touches.length !== 1
      ) {
        tracking = false;
        return;
      }

      const touch = e.touches[0];
      // Leave outermost 10px free for OS system edge gestures
      if (touch.clientX < 10 || touch.clientX > window.innerWidth - 10) {
        tracking = false;
        return;
      }

      clearPendingTimers();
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
        if (absX < 10 && absY < 10) return;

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
        syncMountedNeighbor(dx);
      }

      if (lock === 'horizontal') {
        if (e.cancelable) {
          e.preventDefault();
        }

        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        velocityX = (touch.clientX - lastX) / dt;
        lastX = touch.clientX;
        lastTime = now;
        activeDx = dx;

        syncMountedNeighbor(dx);

        if (rafId === null) {
          rafId = window.requestAnimationFrame(applyDualPageFrame);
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
      const pane = adjacentPaneRef.current;
      const scrim = dimScrimRef.current;

      const {
        prevRoute: prev,
        nextRoute: next,
        isSubRoute: sub,
        backFallbackPath: backPath,
        onSwipeCommitStart: notifyCommit,
        onSwipeNavigate: go,
        onSwipeBack: goBack,
        prefersReducedMotion: reduced,
      } = stateRef.current;

      const vw = Math.max(window.innerWidth, 320);
      const commitThreshold = Math.min(vw * 0.25, 100);
      const elapsed = Math.max(1, performance.now() - startTime);
      const avgVelocity = activeDx / elapsed;
      const effectiveVelocity = Math.abs(velocityX) > 0.14 ? velocityX : avgVelocity;

      const isFastFlickLeft = effectiveVelocity < -0.38 && activeDx < -32;
      const isFastFlickRight = effectiveVelocity > 0.38 && activeDx > 32;

      const shouldGoNext =
        !cancelled && Boolean(next) && (activeDx <= -commitThreshold || isFastFlickLeft);
      const shouldGoPrev =
        !cancelled && (Boolean(prev) || sub) && (activeDx >= commitThreshold || isFastFlickRight);

      const easeCurve = 'cubic-bezier(0.22, 1, 0.36, 1)';

      if ((shouldGoNext && next) || shouldGoPrev) {
        const direction: -1 | 1 = shouldGoNext ? 1 : -1;
        const targetPath = shouldGoNext ? next!.path : sub ? backPath : prev!.path;
        const remainingRatio = Math.max(0.2, 1 - Math.abs(activeDx) / vw);
        const durationMs = reduced ? 10 : Math.round(180 + remainingRatio * 130);

        liveDragRef.current.committing = true;
        notifyCommit?.(targetPath);

        if (track) {
          track.style.transition = `transform ${durationMs}ms ${easeCurve}`;
          track.style.transform = `translate3d(${direction === 1 ? -vw : vw}px, 0, 0)`;
        }
        if (pane) {
          pane.style.transition = `transform ${durationMs}ms ${easeCurve}`;
          pane.style.transform = 'translate3d(0px, 0, 0)';
        }
        if (scrim) {
          scrim.style.transition = `opacity ${durationMs}ms ease-out`;
          scrim.style.opacity = '0.16';
        }

        settleTimerId = window.setTimeout(() => {
          settleTimerId = null;
          // Suppress route fade/slide animation because incoming page is ALREADY settled at x=0, y=0
          setSuppressRouteAnim(true);
          scrollInstantToTop();

          if (track) {
            track.style.transition = 'none';
            track.style.transform = '';
            track.style.willChange = '';
          }

          if (shouldGoPrev && sub) {
            goBack();
          } else {
            go(targetPath, 0);
          }

          // Wait two paint frames so the real route paints cleanly underneath before removing the overlay
          cleanupRaf1 = window.requestAnimationFrame(() => {
            cleanupRaf1 = null;
            cleanupRaf2 = window.requestAnimationFrame(() => {
              cleanupRaf2 = null;
              resetAllVisuals();
              window.setTimeout(() => setSuppressRouteAnim(false), 60);
            });
          });
        }, durationMs + 12);

        return;
      }

      // Snap BOTH pages smoothly back to rest
      const snapDurationMs = reduced ? 10 : 260;
      if (track) {
        track.style.transition = `transform ${snapDurationMs}ms ${easeCurve}`;
        track.style.transform = 'translate3d(0px, 0, 0)';
      }
      if (pane && mountedSide) {
        pane.style.transition = `transform ${snapDurationMs}ms ${easeCurve}`;
        pane.style.transform = `translate3d(${mountedSide === 'next' ? vw : -vw}px, 0, 0)`;
      }
      if (scrim) {
        scrim.style.transition = `opacity ${snapDurationMs}ms ease-out`;
        scrim.style.opacity = '0';
      }

      settleTimerId = window.setTimeout(() => {
        settleTimerId = null;
        resetAllVisuals();
      }, snapDurationMs + 16);
    };

    const handleTouchEnd = () => finishSwipe(false);
    const handleTouchCancel = () => finishSwipe(true);

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    container.addEventListener('touchcancel', handleTouchCancel, { passive: true });

    return () => {
      clearPendingTimers();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      container.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, []);

  const isMobileViewport = typeof window !== 'undefined' && window.innerWidth < 768;
  const slideOffset =
    !suppressRouteAnim && !prefersReducedMotion && isMobileViewport && navDirection !== 0
      ? navDirection * 56
      : 0;

  return (
    <div ref={containerRef} className="relative flex-1 w-full">
      {/* Live 1:1 Current Page Track */}
      <div ref={trackRef} className="relative w-full">
        <motion.div
          key={currentPath}
          initial={
            suppressRouteAnim || prefersReducedMotion
              ? false
              : slideOffset !== 0
                ? { x: slideOffset, opacity: 0.45 }
                : { opacity: 0 }
          }
          animate={{ x: 0, opacity: 1 }}
          transition={
            suppressRouteAnim
              ? { duration: 0 }
              : slideOffset !== 0
                ? { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
          }
        >
          {children}
        </motion.div>

        {/* Subtle Depth Scrim Over Outgoing Page During Active Dual-Page Swipe */}
        <div
          ref={dimScrimRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="md:hidden no-print pointer-events-none absolute inset-0 z-[34] bg-[#062430]"
        />
      </div>

      {/* Live Side-by-Side Incoming Adjacent Page Layer (Visible Simultaneously While Swiping!) */}
      {activePreview && (
        <div
          ref={adjacentPaneRef}
          aria-hidden="true"
          className={`md:hidden no-print fixed inset-0 z-[35] bg-white overflow-hidden pointer-events-none select-none pb-[82px] ${
            activePreview.side === 'next'
              ? 'shadow-[-16px_0_38px_rgba(11,63,82,0.18)] border-l border-[#1587A8]/15'
              : 'shadow-[16px_0_38px_rgba(11,63,82,0.18)] border-r border-[#1587A8]/15'
          }`}
        >
          <div className="w-full min-h-full bg-white text-[#0B3F52]">
            {renderPageForPath(activePreview.targetPath)}
          </div>
        </div>
      )}
    </div>
  );
}
