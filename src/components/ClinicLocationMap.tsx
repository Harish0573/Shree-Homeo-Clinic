import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Car,
  Compass,
  ExternalLink,
  Footprints,
  Loader2,
  MapPin,
  Navigation,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { CLINIC_INFO } from '../types/clinic';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';
const CLINIC_SEARCH_QUERY =
  'Shree Homeo Clinic, Kathora Rd, Siddhivinayak Nagar, Amravati, Maharashtra 444604, India';
const INITIAL_REGIONAL_CENTER: google.maps.LatLngLiteral = { lat: 20.9, lng: 77.75 };

const PRESET_ORIGINS = [
  'Amravati Railway Station, Maharashtra',
  'Rajkamal Square, Amravati, Maharashtra',
  'Irwin Square, Amravati, Maharashtra',
] as const;

type TravelOption = 'DRIVING' | 'WALKING';

interface ResolvedClinicLocation {
  position: google.maps.LatLngLiteral;
  formattedAddress: string;
  displayName: string;
}

interface RouteSummary {
  originLabel: string;
  distanceText: string;
  durationText: string;
  travelMode: TravelOption;
}

function isQuotaError(err: unknown): boolean {
  const message =
    err instanceof Error ? err.message : typeof err === 'string' ? err : JSON.stringify(err ?? '');
  return (
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('OVER_QUERY_LIMIT') ||
    message.includes('OverQuotaMapError') ||
    message.includes('QuotaExceededError') ||
    message.includes('429')
  );
}

function formatDistance(meters: number | null | undefined): string {
  if (typeof meters !== 'number' || Number.isNaN(meters)) return '—';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function formatDuration(durationMillis: number | null | undefined): string {
  if (typeof durationMillis !== 'number' || Number.isNaN(durationMillis)) return '—';
  const totalMinutes = Math.max(1, Math.round(durationMillis / 60000));
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} hr ${mins} min` : `${hours} hr`;
}

function ClinicMapInner() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const apiStatus = useApiLoadingStatus();

  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [clinicLoc, setClinicLoc] = useState<ResolvedClinicLocation | null>(null);
  const [locLoading, setLocLoading] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);

  const [originInput, setOriginInput] = useState('');
  const [travelMode, setTravelMode] = useState<TravelOption>('DRIVING');
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [originPin, setOriginPin] = useState<{
    position: google.maps.LatLngLiteral;
    label: string;
  } | null>(null);

  const clinicLookupKeyRef = useRef<string | null>(null);
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const routeRequestIdRef = useRef(0);

  const clearPolylines = useCallback(() => {
    polylinesRef.current.forEach((line) => line.setMap(null));
    polylinesRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearPolylines();
    };
  }, [clearPolylines]);

  const resolveClinicLocation = useCallback(
    async (force = false) => {
      if (!placesLib) return;
      if (!force && clinicLookupKeyRef.current === CLINIC_SEARCH_QUERY) return;
      clinicLookupKeyRef.current = CLINIC_SEARCH_QUERY;

      setLocLoading(true);
      setLocError(null);

      try {
        // Places API (New): Place.searchByText
        // https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
        const { places } = await placesLib.Place.searchByText({
          textQuery: CLINIC_SEARCH_QUERY,
          fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
          language: 'en',
          region: 'IN',
          maxResultCount: 1,
        });

        const match = places?.[0];
        if (match?.location) {
          const latLng: google.maps.LatLngLiteral = {
            lat: match.location.lat(),
            lng: match.location.lng(),
          };
          setClinicLoc({
            position: latLng,
            formattedAddress: match.formattedAddress ?? CLINIC_INFO.fullAddress,
            displayName: match.displayName ?? CLINIC_INFO.brandName,
          });
          setInfoOpen(true);
          if (map) {
            map.panTo(latLng);
            map.setZoom(16);
          }
        } else {
          setLocError('Could not locate the clinic street address on the map right now.');
        }
      } catch (err: unknown) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLocError('Unable to load live clinic coordinates. Please check your connection or retry.');
      } finally {
        setLocLoading(false);
      }
    },
    [placesLib, map]
  );

  useEffect(() => {
    if (!placesLib) return;
    void resolveClinicLocation(false);
  }, [placesLib, resolveClinicLocation]);

  // Center map smoothly once both map and resolved location are available
  useEffect(() => {
    if (map && clinicLoc && !routeSummary) {
      map.panTo(clinicLoc.position);
      map.setZoom(16);
    }
  }, [map, clinicLoc, routeSummary]);

  const computeClinicRoute = useCallback(
    async (queryText: string, mode: TravelOption) => {
      const trimmed = queryText.trim();
      if (!trimmed) {
        setRouteError('Please enter a starting landmark or area in Amravati.');
        return;
      }
      if (!placesLib || !routesLib || !clinicLoc) {
        setRouteError('Map services are still initializing. Please try again in a moment.');
        return;
      }

      const reqId = ++routeRequestIdRef.current;
      setRouteLoading(true);
      setRouteError(null);

      try {
        const biasedQuery = trimmed.toLowerCase().includes('amravati')
          ? trimmed
          : `${trimmed}, Amravati, Maharashtra, India`;

        const { places } = await placesLib.Place.searchByText({
          textQuery: biasedQuery,
          fields: ['displayName', 'formattedAddress', 'location'],
          language: 'en',
          region: 'IN',
          maxResultCount: 1,
        });

        if (reqId !== routeRequestIdRef.current) return;

        const originPlace = places?.[0];
        if (!originPlace?.location) {
          setRouteError(`Could not find "${trimmed}". Try a nearby square or landmark in Amravati.`);
          setRouteLoading(false);
          return;
        }

        const originPosition: google.maps.LatLngLiteral = {
          lat: originPlace.location.lat(),
          lng: originPlace.location.lng(),
        };

        // Routes API via JS SDK wrapper: Route.computeRoutes
        // https://developers.google.com/maps/documentation/javascript/routes?utm_campaign=gmp_mcp_codeassist_v1_aistudio
        const response = await routesLib.Route.computeRoutes({
          origin: originPosition,
          destination: clinicLoc.position,
          travelMode: mode as unknown as google.maps.TravelMode,
          fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
        });

        if (reqId !== routeRequestIdRef.current) return;

        const primaryRoute = response?.routes?.[0];
        if (!primaryRoute) {
          setRouteError('No route found between those two points.');
          setRouteLoading(false);
          return;
        }

        clearPolylines();
        const createdLines = primaryRoute.createPolylines({
          polylineOptions: {
            strokeColor: '#1587A8',
            strokeOpacity: 0.92,
            strokeWeight: 5,
          },
        });
        createdLines.forEach((line) => line.setMap(map ?? null));
        polylinesRef.current = createdLines;

        if (map && primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 60);
        }

        const label = originPlace.displayName ?? trimmed;
        setOriginPin({ position: originPosition, label });
        setRouteSummary({
          originLabel: label,
          distanceText: formatDistance(primaryRoute.distanceMeters),
          durationText: formatDuration(primaryRoute.durationMillis),
          travelMode: mode,
        });
      } catch (err: unknown) {
        if (reqId !== routeRequestIdRef.current) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setRouteError('Unable to calculate route right now. You can open Google Maps directly below.');
      } finally {
        if (reqId === routeRequestIdRef.current) {
          setRouteLoading(false);
        }
      }
    },
    [placesLib, routesLib, clinicLoc, clearPolylines, map]
  );

  const handleRouteSubmit = (e: FormEvent) => {
    e.preventDefault();
    void computeClinicRoute(originInput, travelMode);
  };

  const handlePresetClick = (preset: string) => {
    setOriginInput(preset);
    void computeClinicRoute(preset, travelMode);
  };

  const handleResetMap = () => {
    clearPolylines();
    setOriginPin(null);
    setRouteSummary(null);
    setRouteError(null);
    setOriginInput('');
    if (map && clinicLoc) {
      map.panTo(clinicLoc.position);
      map.setZoom(16);
      setInfoOpen(true);
    }
  };

  const directionsExternalUrl = clinicLoc
    ? `https://www.google.com/maps/dir/?api=1&destination=${clinicLoc.position.lat},${clinicLoc.position.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC_INFO.fullAddress)}`;

  const isAuthFailed =
    apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <div className="space-y-6">
      {/* Interactive Route & Travel Time Planner Bar */}
      <div className="rounded-[24px] bg-[#F8FBFD] border border-slate-200/80 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-semibold text-[#1587A8]">Live Directions Estimator</p>
            <h3 className="font-display text-lg font-bold text-[#0B3F52] mt-0.5">
              Check distance &amp; travel time to {CLINIC_INFO.brandName}
            </h3>
          </div>

          <div
            className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-full self-start lg:self-auto"
            role="group"
            aria-label="Travel mode"
          >
            <button
              type="button"
              onClick={() => {
                setTravelMode('DRIVING');
                if (originInput.trim()) void computeClinicRoute(originInput, 'DRIVING');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                travelMode === 'DRIVING'
                  ? 'bg-[#0B3F52] text-white'
                  : 'text-[#0B3F52] hover:bg-[#EDF7FA]'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              Driving
            </button>
            <button
              type="button"
              onClick={() => {
                setTravelMode('WALKING');
                if (originInput.trim()) void computeClinicRoute(originInput, 'WALKING');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                travelMode === 'WALKING'
                  ? 'bg-[#0B3F52] text-white'
                  : 'text-[#0B3F52] hover:bg-[#EDF7FA]'
              }`}
            >
              <Footprints className="w-3.5 h-3.5" />
              Walking
            </button>
          </div>
        </div>

        <form onSubmit={handleRouteSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Compass className="w-4 h-4 text-[#1587A8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={originInput}
              onChange={(e) => setOriginInput(e.target.value)}
              placeholder="Enter your starting landmark in Amravati (e.g., Rajkamal Square)"
              aria-label="Starting landmark or address"
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="submit"
              disabled={routeLoading || !clinicLoc}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] disabled:opacity-60 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              {routeLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Navigation className="w-4 h-4" />
              )}
              Show Route
            </button>
            {routeSummary && (
              <button
                type="button"
                onClick={handleResetMap}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-4 text-xs font-semibold text-[#0B3F52] bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </form>

        {/* Quick Amravati Landmarks */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
          <span className="font-medium text-slate-500">Quick landmarks:</span>
          {PRESET_ORIGINS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className="text-[#1587A8] hover:text-[#0B3F52] hover:underline font-medium cursor-pointer whitespace-nowrap"
            >
              {preset.replace(', Maharashtra', '')}
            </button>
          ))}
        </div>

        {/* Live Route Result Strip */}
        {routeSummary && (
          <div className="mt-4 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#0B3F52]">
              <span className="font-semibold">From {routeSummary.originLabel}</span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#1587A8]">
                {routeSummary.distanceText}
              </span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#D4261C]">
                Est. {routeSummary.durationText} ({routeSummary.travelMode.toLowerCase()})
              </span>
            </div>
            <a
              href={directionsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3F52] hover:text-[#D4261C] whitespace-nowrap"
            >
              Turn-by-Turn in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {routeError && (
          <div
            role="alert"
            className="mt-3 flex items-center gap-2 text-xs sm:text-sm text-[#991B1B] bg-[#FDF2F2] rounded-xl px-3.5 py-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{routeError}</span>
          </div>
        )}
      </div>

      {/* Interactive Google Map Canvas (Explicit Height Required — CF2) */}
      <div className="relative w-full h-[420px] sm:h-[480px] rounded-[28px] overflow-hidden border border-slate-200/90 bg-[#EDF7FA]">
        {isAuthFailed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
            <MapPin className="w-10 h-10 text-[#D4261C] mb-3" />
            <p className="font-display text-lg font-bold text-[#0B3F52]">{CLINIC_INFO.brandName}</p>
            <p className="text-sm text-slate-600 mt-1 max-w-md">{CLINIC_INFO.fullAddress}</p>
            <a
              href={directionsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors"
            >
              Open Location in Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ) : (
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={INITIAL_REGIONAL_CENTER}
            defaultZoom={11}
            gestureHandling="cooperative"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            {clinicLoc && (
              <AdvancedMarker
                ref={markerRef}
                position={clinicLoc.position}
                title={`${CLINIC_INFO.brandName} — ${CLINIC_INFO.location}`}
                onClick={() => setInfoOpen((prev) => !prev)}
              >
                <Pin
                  background="#D4261C"
                  borderColor="#8F1710"
                  glyphColor="#FFFFFF"
                  scale={1.2}
                />
              </AdvancedMarker>
            )}

            {originPin && (
              <AdvancedMarker position={originPin.position} title={originPin.label}>
                <Pin
                  background="#0B3F52"
                  borderColor="#072A38"
                  glyphColor="#FFFFFF"
                  scale={1.0}
                />
              </AdvancedMarker>
            )}

            {clinicLoc && infoOpen && marker && (
              <InfoWindow
                anchor={marker}
                maxWidth={270}
                onCloseClick={() => setInfoOpen(false)}
              >
                <div className="p-1 text-[#0B3F52] space-y-1.5">
                  <p className="font-display text-sm font-bold text-[#0B3F52]">
                    {CLINIC_INFO.brandName}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {CLINIC_INFO.fullAddress}
                  </p>
                  <p className="font-mono text-[11px] tabular-nums text-[#1587A8] font-medium">
                    Mon – Sat · 10:00 AM–1:30 PM &amp; 5:00–8:30 PM
                  </p>
                  <a
                    href={directionsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#D4261C] hover:underline"
                  >
                    Get Directions
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        )}

        {/* Quiet Loading Overlay while Resolving Clinic Pin */}
        {locLoading && (
          <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-3.5 py-2 flex items-center gap-2 text-xs font-medium text-[#0B3F52] shadow-sm">
            <Loader2 className="w-3.5 h-3.5 text-[#1587A8] animate-spin" />
            Locating Kathora Rd, Siddhivinayak Nagar, Amravati...
          </div>
        )}

        {locError && !locLoading && (
          <div className="absolute top-4 left-4 right-4 sm:right-auto z-10 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-3 text-xs text-[#0B3F52] shadow-sm">
            <AlertCircle className="w-4 h-4 text-[#D4261C] shrink-0" />
            <span>{locError}</span>
            <button
              type="button"
              onClick={() => void resolveClinicLocation(true)}
              className="inline-flex items-center gap-1 font-semibold text-[#1587A8] hover:underline cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Bottom Map Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
        <p>
          Showing <strong className="font-semibold text-[#0B3F52]">{CLINIC_INFO.fullAddress}</strong>
        </p>
        <a
          href={directionsExternalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#D4261C] hover:text-[#9E1A13] whitespace-nowrap"
        >
          Open Clinic in Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

export default function ClinicLocationMap() {
  const fallbackDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.fullAddress
  )}`;

  if (!MAPS_API_KEY) {
    return (
      <div className="w-full h-[380px] rounded-[28px] border border-slate-200 bg-[#F8FBFD] flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-10 h-10 text-[#D4261C] mb-3" />
        <p className="font-display text-lg font-bold text-[#0B3F52]">{CLINIC_INFO.brandName}</p>
        <p className="text-sm text-slate-600 mt-1 max-w-md">{CLINIC_INFO.fullAddress}</p>
        <a
          href={fallbackDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors"
        >
          View on Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['marker', 'places', 'routes']}
      language="en"
      region="IN"
    >
      <ClinicMapInner />
    </APIProvider>
  );
}
