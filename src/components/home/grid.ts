// Listing grid (Figma layout rules): mobile 2-up gap 12 · tablet 3-up gap 16 ·
// desktop 4-up gap 24 (3-up while the D1 filter sidebar takes space).
// Plain module (not "use client") so both server and client components can import the string.
export const feedGridClass = "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:gap-6 xl:grid-cols-4";
