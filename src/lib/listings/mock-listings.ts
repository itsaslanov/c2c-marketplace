import type { FeedListing } from "./feed";

// TEMPORARY sample data from the Figma D1 / M1 cards, until the Listing table exists.
// Delete this file when getFeedPage() reads from Prisma.
const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000);

export const MOCK_LISTINGS: FeedListing[] = [
  { id: "m1", title: "Wooden desk chair, solid and comfy", price: 45000, condition: "good", category: "furniture", status: "available", area: "Mapo-gu", likes: 12, photoUrl: "/photo/chair.png", createdAt: hoursAgo(2) },
  { id: "m2", title: 'Laptop 13", 8GB RAM, charger included', price: 380000, condition: "new", category: "electronics", status: "available", area: "Gangnam-gu", likes: 15, photoUrl: "/photo/laptop.png", createdAt: hoursAgo(3) },
  { id: "m3", title: "Rice cooker + kettle set, moving out", price: 30000, condition: "good", category: "kitchen", status: "reserved", area: "Yongsan-gu", likes: 9, photoUrl: "/photo/ricecooker.png", createdAt: hoursAgo(5) },
  { id: "m4", title: "City bike with basket, new tires", price: 60000, condition: "good", category: "bikes", status: "available", area: "Seodaemun-gu", likes: 21, photoUrl: "/photo/bicycle.png", createdAt: hoursAgo(8) },
  { id: "m5", title: "Winter puffer jacket, size M", price: 70000, condition: "good", category: "clothing", status: "available", area: "Haeundae-gu", likes: 12, photoUrl: "/photo/jacket.png", createdAt: hoursAgo(20) },
  { id: "m6", title: "Floor lamp + English textbooks", price: 25000, condition: "fair", category: "books", status: "available", area: "Suwon", likes: 4, photoUrl: "/photo/lamp.png", createdAt: hoursAgo(30) },
  { id: "m7", title: "Desk chair, light wood", price: 35000, condition: "good", category: "furniture", status: "available", area: "Mapo-gu", likes: 9, photoUrl: "/photo/chair.png", createdAt: hoursAgo(50) },
  { id: "m8", title: "Commuter bike, 7 speed", price: 55000, condition: "for_parts", category: "bikes", status: "reserved", area: "Daejeon", likes: 21, photoUrl: "/photo/bicycle.png", createdAt: hoursAgo(72) },
];
