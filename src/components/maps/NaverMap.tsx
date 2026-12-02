"use client";

import { useEffect, useRef, useState } from "react";
import { MAP_CONFIG } from "@/constants/maps";
import { cn } from "@/lib/cn";
import { loadNaverMaps } from "@/lib/maps/public";

// Interactive Naver map (sell form meet-up card: M4 "map" 168 high / D4 240 high, brand-soft, radius 12).
// Shows a pin on the picked place; without one it just centers on the area. Clicking the map does nothing on purpose:
// the spot comes from place search (a public place), so nobody pins their home by accident.
type Props = {
  center: { lat: number; lng: number };
  /** Pin at the center (a picked place). */
  pin?: boolean;
  level?: number;
  label: string;
  className?: string;
};

export function NaverMap({ center, pin = false, level = MAP_CONFIG.placeLevel, label, className }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<naver.maps.Map | null>(null);
  const marker = useRef<naver.maps.Marker | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // Create the map once.
  useEffect(() => {
    let cancelled = false;
    loadNaverMaps()
      .then((maps) => {
        if (cancelled || !el.current) return;
        map.current = new maps.Map(el.current, {
          center: new maps.LatLng(center.lat, center.lng),
          zoom: level,
          zoomControl: false,
          mapDataControl: false,
          scaleControl: false,
          scrollWheel: false,
          disableDoubleClickZoom: true,
        });
        setReady(true);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      marker.current?.setMap(null);
      map.current?.destroy();
      map.current = null;
      marker.current = null;
    };
    // Center / level updates are handled below; the map itself is created once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow center / pin / level changes.
  useEffect(() => {
    const maps = window.naver?.maps;
    if (!ready || !maps || !map.current) return;
    const pos = new maps.LatLng(center.lat, center.lng);
    map.current.setCenter(pos);
    map.current.setZoom(level, false);
    if (pin) {
      if (marker.current) marker.current.setPosition(pos);
      else marker.current = new maps.Marker({ position: pos, map: map.current });
    } else {
      marker.current?.setMap(null);
      marker.current = null;
    }
  }, [ready, center.lat, center.lng, pin, level]);

  return (
    <div role="img" aria-label={label} className={cn("relative overflow-hidden rounded-md bg-brand-soft", className)}>
      <div ref={el} className="size-full" />
      {failed && <div className="absolute inset-0 bg-brand-soft" aria-hidden="true" />}
    </div>
  );
}
