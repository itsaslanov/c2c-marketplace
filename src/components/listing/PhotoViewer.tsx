"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { LISTING_COPY, PHOTO_VIEWER, PHOTO_VIEWER_COPY as T } from "@/constants/listings";
import { cn } from "@/lib/cn";

// Full-screen photo viewer (Karrot style), opened by tapping a listing photo. Native <dialog> (focus trap, Esc).
// Touch: swipe left/right between photos, swipe down to close, pinch to zoom, double-tap to zoom in/out,
// drag to move a zoomed photo. Desktop: arrows, +/- buttons and keys, mouse wheel zoom at the cursor,
// double-click, drag. The phone/browser Back button closes it (one history entry while open).
// Gestures are handled here (touch-action: none), no library: a view is { s: scale, x, y: offset in px }.

type View = { s: number; x: number; y: number };
const IDENTITY: View = { s: 1, x: 0, y: 0 };
type Point = { x: number; y: number };

const SWIPE_RATIO = 0.18; // part of the width a drag must pass to change photo
const CLOSE_DRAG = 120; // px down to close
const TAP_MS = 300;
const TAP_SLOP = 10; // px a tap may move
const VIEWER_STATE = "photoViewer"; // flag on the history entry the open viewer adds

const ctrl = "flex size-10 items-center justify-center rounded-full bg-scrim/45 text-inv-ink backdrop-blur-sm transition hover:bg-scrim/65 disabled:opacity-30";

export function PhotoViewer({
  photos,
  title,
  start,
  onClose,
}: {
  photos: string[];
  title: string;
  start: number;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [index, setIndex] = useState(start);
  const [view, setView] = useState<View>(IDENTITY);
  const [drag, setDrag] = useState<Point>({ x: 0, y: 0 }); // swipe offset while not zoomed
  const [gesturing, setGesturing] = useState(false);

  // Gesture bookkeeping (refs: they change on every pointer move).
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<{ startView: View; startPoint: Point; startDist: number; startMid: Point; moved: boolean; t: number } | null>(null);
  const lastTap = useRef<{ t: number; p: Point } | null>(null);
  const viewRef = useRef(view);
  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  const last = photos.length - 1;

  // ---- open / close: modal dialog, page scroll lock, one history entry so Back closes the viewer ----
  const closedByPop = useRef(false);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    // Our entry copies the router's state plus a flag, so it's added once (dev runs effects twice) and
    // Back from it lands on the same page with the router's own state.
    if (!window.history.state?.[VIEWER_STATE]) {
      window.history.pushState({ ...window.history.state, [VIEWER_STATE]: true }, "");
    }
    const onPop = () => {
      if (window.history.state?.[VIEWER_STATE]) return;
      closedByPop.current = true;
      onClose();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      root.style.overflow = prevOverflow;
    };
  }, [onClose]);

  /** Close from inside (X, Esc, swipe down): drop our history entry; its popstate calls onClose. */
  const requestClose = useCallback(() => {
    if (closedByPop.current) return;
    window.history.back();
  }, []);

  // ---- geometry ----
  const stageBox = () => stageRef.current?.getBoundingClientRect() ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight);

  /** Displayed (object-contain) size of the current photo at scale 1. */
  const fitted = useCallback(() => {
    const box = stageBox();
    const img = imgRefs.current[index];
    if (!img?.naturalWidth) return { cw: box.width, ch: box.height, iw: box.width, ih: box.height };
    const fit = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
    return { cw: box.width, ch: box.height, iw: img.naturalWidth * fit, ih: img.naturalHeight * fit };
  }, [index]);

  /** Keep the scale in range and the photo covering the screen (no panning into empty space). */
  const clamp = useCallback(
    (v: View): View => {
      const s = Math.min(Math.max(v.s, 1), PHOTO_VIEWER.maxScale);
      if (s === 1) return IDENTITY;
      const { cw, ch, iw, ih } = fitted();
      const mx = Math.max(0, (iw * s - cw) / 2);
      const my = Math.max(0, (ih * s - ch) / 2);
      return { s, x: Math.min(mx, Math.max(-mx, v.x)), y: Math.min(my, Math.max(-my, v.y)) };
    },
    [fitted],
  );

  /** Zoom to scale `s` keeping point `p` (relative to the stage centre) still. */
  const zoomAt = useCallback(
    (from: View, s: number, p: Point): View => {
      const target = Math.min(Math.max(s, 1), PHOTO_VIEWER.maxScale);
      const k = target / from.s;
      return clamp({ s: target, x: p.x - (p.x - from.x) * k, y: p.y - (p.y - from.y) * k });
    },
    [clamp],
  );

  const toCentre = (clientX: number, clientY: number): Point => {
    const box = stageBox();
    return { x: clientX - (box.left + box.width / 2), y: clientY - (box.top + box.height / 2) };
  };

  const goTo = useCallback(
    (i: number) => {
      if (i < 0 || i > last) return;
      setIndex(i);
      setView(IDENTITY);
      setDrag({ x: 0, y: 0 });
    },
    [last],
  );

  const zoomBy = useCallback((factor: number) => setView((v) => zoomAt(v, v.s * factor, { x: 0, y: 0 })), [zoomAt]);

  // ---- keyboard: arrows, +/-, 0 (Esc is the dialog's own cancel) ----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goTo(index - 1);
      else if (e.key === "ArrowRight") goTo(index + 1);
      else if (e.key === "+" || e.key === "=") zoomBy(PHOTO_VIEWER.step);
      else if (e.key === "-") zoomBy(1 / PHOTO_VIEWER.step);
      else if (e.key === "0") setView(IDENTITY);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, index, zoomBy]);

  // ---- mouse wheel / trackpad pinch: zoom at the cursor (non-passive so the page doesn't scroll) ----
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002));
      const box = stage.getBoundingClientRect();
      const p = { x: e.clientX - (box.left + box.width / 2), y: e.clientY - (box.top + box.height / 2) };
      setView((v) => zoomAt(v, v.s * factor, p));
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // ---- pointers: swipe, pan, pinch, double-tap ----
  function beginGesture() {
    const pts = [...pointers.current.values()];
    const mid = pts.length > 1 ? { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 } : pts[0];
    gesture.current = {
      startView: viewRef.current,
      startPoint: pts[0],
      startDist: pts.length > 1 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0,
      startMid: mid,
      moved: gesture.current?.moved ?? false,
      t: gesture.current?.t ?? Date.now(),
    };
  }

  function onPointerDown(e: React.PointerEvent) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (pointers.current.size === 0) gesture.current = null;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setGesturing(true);
    beginGesture();
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!pointers.current.has(e.pointerId) || !gesture.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    const pts = [...pointers.current.values()];

    if (pts.length >= 2) {
      // Pinch: scale by finger distance, keep the point under the fingers under them.
      g.moved = true;
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      const s = Math.min(Math.max((g.startView.s * dist) / g.startDist, 1), PHOTO_VIEWER.maxScale);
      const k = s / g.startView.s;
      const m0 = toCentre(g.startMid.x, g.startMid.y);
      const m1 = toCentre(mid.x, mid.y);
      setView(clamp({ s, x: m1.x - (m0.x - g.startView.x) * k, y: m1.y - (m0.y - g.startView.y) * k }));
      return;
    }

    const dx = pts[0].x - g.startPoint.x;
    const dy = pts[0].y - g.startPoint.y;
    if (Math.hypot(dx, dy) > TAP_SLOP) g.moved = true;
    if (g.startView.s > 1) {
      setView(clamp({ s: g.startView.s, x: g.startView.x + dx, y: g.startView.y + dy }));
    } else {
      // Not zoomed: follow the finger sideways (swipe) or down (close), whichever dominates.
      setDrag(Math.abs(dx) >= Math.abs(dy) ? { x: dx, y: 0 } : { x: 0, y: Math.max(0, dy) });
    }
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!pointers.current.delete(e.pointerId)) return;
    const g = gesture.current;
    if (pointers.current.size > 0) {
      beginGesture(); // one finger left after a pinch: continue as a pan from here
      return;
    }
    setGesturing(false);
    if (!g) return;

    if (!g.moved && Date.now() - g.t < TAP_MS) {
      const p = { x: e.clientX, y: e.clientY };
      const prev = lastTap.current;
      if (prev && Date.now() - prev.t < TAP_MS && Math.hypot(p.x - prev.p.x, p.y - prev.p.y) < 30) {
        lastTap.current = null;
        setView((v) => (v.s > 1 ? IDENTITY : zoomAt(v, PHOTO_VIEWER.doubleTapScale, toCentre(p.x, p.y))));
      } else {
        lastTap.current = { t: Date.now(), p };
      }
    }

    if (viewRef.current.s === 1) {
      const width = stageBox().width;
      if (drag.y > CLOSE_DRAG) requestClose();
      else if (drag.x < -width * SWIPE_RATIO) goTo(index + 1);
      else if (drag.x > width * SWIPE_RATIO) goTo(index - 1);
      setDrag({ x: 0, y: 0 });
    }
  }

  const closeProgress = Math.min(drag.y / (CLOSE_DRAG * 2), 0.6);
  // Rubber band at the first/last photo.
  const dragX = (index === 0 && drag.x > 0) || (index === last && drag.x < 0) ? drag.x / 3 : drag.x;

  return (
    <dialog
      ref={dialogRef}
      aria-label={T.label}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-inv-ink backdrop:bg-transparent"
    >
      <div className="absolute inset-0 bg-scrim transition-opacity" style={{ opacity: 1 - closeProgress }} />

      {/* Stage: all gestures land here. */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn("absolute inset-0 touch-none overflow-hidden select-none", view.s > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in")}
      >
        <div
          className={cn("flex h-full", !gesturing && "transition-transform duration-300 ease-out")}
          style={{ transform: `translate3d(calc(${-index * 100}% + ${dragX}px), ${drag.y}px, 0)` }}
        >
          {photos.map((src, i) => (
            <div key={src + i} className="relative h-full w-full shrink-0">
              <div
                className={cn("absolute inset-0", !gesturing && "transition-transform duration-200 ease-out")}
                style={i === index ? { transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.s})` } : undefined}
              >
                <Image
                  ref={(el) => {
                    imgRefs.current[i] = el;
                  }}
                  unoptimized
                  src={src}
                  alt={LISTING_COPY.photoAlt(title, i + 1, photos.length)}
                  fill
                  sizes="100vw"
                  draggable={false}
                  loading={Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                  className="pointer-events-none object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top bar: close · counter · zoom (desktop). */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 flex items-center gap-2 bg-linear-to-b from-scrim/60 to-transparent px-4 pt-[max(12px,env(safe-area-inset-top))] pb-8 transition-opacity"
        style={{ opacity: 1 - closeProgress * 1.6 }}
      >
        <button type="button" onClick={requestClose} className={cn(ctrl, "pointer-events-auto")}>
          <Icon name="x" size={22} label={T.close} />
        </button>
        <span className="flex-1 text-center type-label-m tabular-nums">{photos.length > 1 ? `${index + 1} / ${photos.length}` : ""}</span>
        <div className="pointer-events-auto hidden gap-2 lg:flex">
          <button type="button" onClick={() => zoomBy(1 / PHOTO_VIEWER.step)} disabled={view.s <= 1} className={ctrl}>
            <Icon name="zoom-out" size={20} label={T.zoomOut} />
          </button>
          <button type="button" onClick={() => zoomBy(PHOTO_VIEWER.step)} disabled={view.s >= PHOTO_VIEWER.maxScale} className={ctrl}>
            <Icon name="zoom-in" size={20} label={T.zoomIn} />
          </button>
        </div>
        <span className="size-10 lg:hidden" />
      </div>

      {/* Desktop arrows (wrapper hides them: ctrl sets its own display). */}
      {photos.length > 1 && (
        <div className="hidden lg:block">
          <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} className={cn(ctrl, "absolute top-1/2 left-4 -translate-y-1/2")}>
            <Icon name="chevron-left" size={24} label={T.prev} />
          </button>
          <button type="button" onClick={() => goTo(index + 1)} disabled={index === last} className={cn(ctrl, "absolute top-1/2 right-4 -translate-y-1/2")}>
            <Icon name="chevron-right" size={24} label={T.next} />
          </button>
        </div>
      )}
    </dialog>
  );
}
