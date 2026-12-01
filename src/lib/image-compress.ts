// Browser-only: shrink a photo before upload (CLAUDE.md: WebP, max ~1600px + ~400px thumbnail).
// Saves upload time on phones and storage space. Falls back to JPEG where the browser
// can't encode WebP (older Safari quietly returns PNG for "image/webp").

type Encoded = { blob: Blob; type: "image/webp" | "image/jpeg" };

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
}

async function encode(bitmap: ImageBitmap, maxPx: number, type?: Encoded["type"]): Promise<Encoded> {
  const scale = Math.min(1, maxPx / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  if (type !== "image/jpeg") {
    const webp = await canvasToBlob(canvas, "image/webp", 0.82);
    if (webp?.type === "image/webp") return { blob: webp, type: "image/webp" };
  }
  const jpeg = await canvasToBlob(canvas, "image/jpeg", 0.85);
  if (!jpeg) throw new Error("Could not encode image");
  return { blob: jpeg, type: "image/jpeg" };
}

/** Full-size + thumbnail, both in the same format. Throws if the browser can't read the file (e.g. HEIC on Chrome). */
export async function compressPhoto(file: File, maxPx: number, thumbMaxPx: number) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }); // respects phone rotation
  try {
    const full = await encode(bitmap, maxPx);
    const thumb = await encode(bitmap, thumbMaxPx, full.type);
    return { full: full.blob, thumb: thumb.blob, type: full.type };
  } finally {
    bitmap.close();
  }
}

/** One small square-ish image for avatars (no thumbnail). */
export async function compressAvatar(file: File, maxPx: number) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  try {
    const out = await encode(bitmap, maxPx);
    return { blob: out.blob, type: out.type };
  } finally {
    bitmap.close();
  }
}
