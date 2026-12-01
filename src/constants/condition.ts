// Item condition: 4 fixed levels. The seller picks one; they never write the description.
export const CONDITIONS = {
  new: {
    label: "New",
    dots: 4,
    description: "Unused, with tags or in the original box.",
  },
  good: {
    label: "Good",
    dots: 3,
    description: "Used but works perfectly. Light signs of wear.",
  },
  fair: {
    label: "Fair",
    dots: 2,
    description: "Visible wear or small flaws, but works as it should.",
  },
  for_parts: {
    label: "For parts",
    dots: 1,
    description: "Doesn't fully work. Sold for repair or parts.",
  },
} as const;

export type ConditionLevel = keyof typeof CONDITIONS;
