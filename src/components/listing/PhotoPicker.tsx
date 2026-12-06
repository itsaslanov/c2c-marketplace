"use client";

/* eslint-disable @next/next/no-img-element -- local blob: previews, next/image can't optimize them */
import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { LISTING_COPY as T, LISTING_LIMITS } from "@/constants/listings";
import { cn } from "@/lib/cn";
import { compressPhoto } from "@/lib/image-compress";
import { discardPhotoUploads, requestPhotoUploads } from "@/lib/listings/photo-actions";

// Figma M4/D4 "photos": add tile (96 / 120, border muted, radius 12, camera + "2 / 5") + photo tiles, gap 12 / 16.
// Photos upload right after you pick them (compressed in the browser, then straight to storage with a
// presigned URL). The form only submits the finished keys as hidden "photoKeys" inputs, first = cover.

export type PhotoItem = {
  id: string;
  preview: string; // blob: URL of the local file
  status: "uploading" | "done" | "error";
  key?: string;
  error?: string;
  /** Already saved on the listing (edit form): removing it here must not delete the file yet. */
  existing?: boolean;
};

type Props = {
  items: PhotoItem[];
  setItems: (update: (items: PhotoItem[]) => PhotoItem[]) => void;
  error?: string;
};

const tile = "relative size-24 shrink-0 overflow-hidden rounded-md lg:size-[120px]";

async function put(url: string, blob: Blob, type: string) {
  const res = await fetch(url, { method: "PUT", body: blob, headers: { "Content-Type": type } });
  if (!res.ok) throw new Error(`Upload failed (${res.status})`);
}

export function PhotoPicker({ items, setItems, error }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const slots = LISTING_LIMITS.photosMax - items.length;

  const update = (id: string, patch: Partial<PhotoItem>) => setItems((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = [...(e.target.files ?? [])].slice(0, slots);
    e.target.value = ""; // allow picking the same file again later
    if (files.length === 0) return;

    const added: PhotoItem[] = files.map((f) => ({ id: crypto.randomUUID(), preview: URL.createObjectURL(f), status: "uploading" }));
    setItems((list) => [...list, ...added]);

    // 1. Compress in the browser.
    const compressed = await Promise.all(files.map((f) => compressPhoto(f, LISTING_LIMITS.photoMaxPx, LISTING_LIMITS.thumbMaxPx).catch(() => null)));
    const ready = added.filter((_, i) => compressed[i]);
    added.forEach((p, i) => !compressed[i] && update(p.id, { status: "error", error: T.photoUnreadable }));
    const blobs = compressed.filter((c) => c !== null);
    if (blobs.length === 0) return;

    // 2. Ask the server for upload URLs.
    const res = await requestPhotoUploads(blobs.map((c) => ({ contentType: c.type, size: c.full.size, thumbSize: c.thumb.size })));
    if (!res.uploads) {
      ready.forEach((p) => update(p.id, { status: "error", error: res.error ?? T.photoFailed }));
      return;
    }

    // 3. Upload full + thumbnail straight to storage.
    await Promise.all(
      ready.map(async (p, i) => {
        const { key, url, thumbUrl } = res.uploads![i];
        const c = blobs[i];
        try {
          await Promise.all([put(url, c.full, c.type), put(thumbUrl, c.thumb, c.type)]);
          update(p.id, { status: "done", key });
        } catch {
          update(p.id, { status: "error", error: T.photoFailed });
        }
      }),
    );
  }

  function remove(item: PhotoItem) {
    setItems((list) => list.filter((p) => p.id !== item.id));
    if (item.existing) return; // deleted from storage only after the edit is saved
    URL.revokeObjectURL(item.preview);
    if (item.key) void discardPhotoUploads([item.key]);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:gap-4 lg:px-0">
        {slots > 0 && (
          <button
            type="button"
            onClick={() => input.current?.click()}
            className={cn(tile, "flex flex-col items-center justify-center gap-1 border border-dashed border-muted bg-card text-ink lg:gap-1.5")}
          >
            <Icon name="camera" />
            <span className="type-label-s hidden lg:block">{T.addPhotos}</span>
            <span className="type-meta text-muted lg:type-body-s">
              {items.length} / {LISTING_LIMITS.photosMax}
            </span>
          </button>
        )}

        {items.map((p, i) => (
          <div key={p.id} className={cn(tile, "bg-surface")}>
            <img src={p.preview} alt={T.photoPreviewAlt(i + 1)} className={cn("size-full object-cover", p.status !== "done" && "opacity-60")} />
            {i === 0 && p.status === "done" && (
              <span className="type-label-s absolute bottom-1.5 left-1.5 rounded-pill bg-action px-2 py-0.5 text-action-ink">{T.cover}</span>
            )}
            {p.status === "uploading" && (
              <span className="type-meta absolute inset-x-0 bottom-0 bg-card/80 py-1 text-center text-ink">{T.photoUploading}</span>
            )}
            {p.status === "error" && (
              <span className="type-meta absolute inset-x-0 bottom-0 bg-danger-soft py-1 text-center text-danger" title={p.error}>
                {T.photoFailed}
              </span>
            )}
            <button
              type="button"
              onClick={() => remove(p)}
              className="absolute top-1.5 right-1.5 flex size-7 items-center justify-center rounded-full bg-card text-ink shadow-sm dark:shadow-none dark:ring-1 dark:ring-line"
            >
              <Icon name="x" size={16} label={T.removePhoto} />
            </button>
            {p.key && <input type="hidden" name="photoKeys" value={p.key} />}
          </div>
        ))}
      </div>

      <input ref={input} type="file" accept="image/*" multiple hidden onChange={onPick} />
      {items.find((p) => p.error)?.error === T.photoUnreadable && <p className="type-body-s text-danger">{T.photoUnreadable}</p>}
      {error && <p className="type-body-s text-danger">{error}</p>}
    </div>
  );
}
