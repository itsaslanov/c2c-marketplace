// Public URLs for stored files. Browser-safe: only uses NEXT_PUBLIC_STORAGE_PUBLIC_URL (no secret keys),
// so client components can use it too. src/lib/storage.ts re-exports these for server code.

const base = () => (process.env.NEXT_PUBLIC_STORAGE_PUBLIC_URL ?? "").replace(/\/$/, "");

/** Public URL for reading an object (the bucket is public-read). */
export function publicUrl(key: string) {
  return `${base()}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

/**
 * User avatars: User.image holds our storage key ("avatars/<userId>/<uuid>.webp") for uploaded photos,
 * or a full https URL for photos from Kakao/Google later. Returns something <Avatar src> can show.
 */
export function avatarUrl(image: string | null | undefined) {
  if (!image) return null;
  return /^https?:\/\//.test(image) ? image : publicUrl(image);
}
