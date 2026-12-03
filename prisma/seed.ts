// Sample data for local testing: one demo seller + the 8 listings from the Figma home screen.
// Run: npx prisma db seed   (re-running replaces the demo seller's listings, nothing else)
// Photos: uploads public/photo/*.png to storage as "seed/<name>.png" (+ "_thumb" copy), like real uploads.
// Local development only: refuses unless DATABASE_URL points at this machine or ALLOW_SEED=1 is set
// (our dev setup shares the Supabase database, so seeding there is always a deliberate choice).
import "dotenv/config";
import { readFile } from "node:fs/promises";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type Category, type Condition, type ListingStatus } from "../src/generated/prisma/client";
import { putObject, thumbKeyFor } from "../src/lib/storage";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1", "host.docker.internal"]);

function assertSeedAllowed() {
  if (process.env.ALLOW_SEED === "1") return;
  let host = "";
  try {
    host = new URL(process.env.DATABASE_URL ?? "").hostname;
  } catch {
    // unparsable or missing URL: treat as not local
  }
  if (LOCAL_HOSTS.has(host)) return;
  console.error(
    [
      `Refusing to seed: DATABASE_URL points at "${host || "(not set)"}", not a local database.`,
      "Seed data (demo seller + sample listings) is for local development only.",
      "If you really mean this database: ALLOW_SEED=1 npx prisma db seed",
    ].join("\n"),
  );
  process.exit(1);
}

// Before connecting or uploading anything.
assertSeedAllowed();

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

// example.com is reserved for examples, so this can never be a real person's inbox.
const DEMO_SELLER = { email: "demo-seller@example.com", name: "Minji K." };

const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000);

type SeedListing = {
  title: string;
  description: string;
  price: number;
  negotiable?: boolean;
  condition: Condition;
  category: Category;
  status?: ListingStatus;
  city: string;
  district: string | null;
  meetSpot?: string;
  photo: string;
  hours: number;
};

const LISTINGS: SeedListing[] = [
  { title: "Wooden desk chair, solid and comfy", description: "Bought last spring for my one-room. Solid pine, no wobble. A few light scratches on the legs.", price: 45000, negotiable: true, condition: "good", category: "furniture", city: "seoul", district: "Mapo-gu", meetSpot: "Hapjeong Station", photo: "chair.png", hours: 2 },
  { title: 'Laptop 13", 8GB RAM, charger included', description: "Used for one semester. Battery still lasts most of the day. Comes with the original charger and box.", price: 380000, condition: "new", category: "electronics", city: "seoul", district: "Gangnam-gu", meetSpot: "Gangnam Station exit 11", photo: "laptop.png", hours: 3 },
  { title: "Rice cooker + kettle set, moving out", description: "Moving back home, so selling both together. Everything works, cleaned and ready.", price: 30000, condition: "good", category: "kitchen", status: "reserved", city: "seoul", district: "Yongsan-gu", meetSpot: "Itaewon Station", photo: "ricecooker.png", hours: 5 },
  { title: "City bike with basket, new tires", description: "Tires and brakes replaced last month. Basket and lock included.", price: 60000, negotiable: true, condition: "good", category: "bikes", city: "seoul", district: "Seodaemun-gu", meetSpot: "Sinchon Station", photo: "bicycle.png", hours: 8 },
  { title: "Winter puffer jacket, size M", description: "Warm enough for Seoul winters. Worn one season, no stains.", price: 70000, condition: "good", category: "clothing", city: "busan", district: "Haeundae-gu", photo: "jacket.png", hours: 20 },
  { title: "Floor lamp + English textbooks", description: "Free-standing lamp plus three TOPIK and English grammar books.", price: 25000, condition: "fair", category: "books", city: "gyeonggi", district: "Suwon", photo: "lamp.png", hours: 30 },
  { title: "Desk chair, light wood", description: "Simple wooden chair, matches most desks.", price: 0, condition: "good", category: "furniture", city: "seoul", district: "Mapo-gu", meetSpot: "Mangwon Station", photo: "chair.png", hours: 50 },
  { title: "Commuter bike, 7 speed", description: "Gears slip sometimes, needs a tune-up. Good for parts or a fixer project.", price: 55000, condition: "for_parts", category: "bikes", status: "reserved", city: "daejeon", district: "Yuseong-gu", photo: "bicycle.png", hours: 72 },
];

/** Upload each sample photo once; returns file name → object key. */
async function uploadSamplePhotos(names: string[]) {
  const keys = new Map<string, string>();
  for (const name of new Set(names)) {
    const key = `seed/${name}`;
    const body = await readFile(`public/photo/${name}`);
    // The sample images are already small, so the same file serves as the thumbnail.
    await Promise.all([putObject(key, body, "image/png"), putObject(thumbKeyFor(key), body, "image/png")]);
    keys.set(name, key);
  }
  return keys;
}

async function main() {
  const seller = await prisma.user.upsert({
    where: { email: DEMO_SELLER.email },
    update: { name: DEMO_SELLER.name, termsAcceptedAt: new Date() },
    create: { ...DEMO_SELLER, emailVerified: true, termsAcceptedAt: new Date() },
  });

  const photoKeys = await uploadSamplePhotos(LISTINGS.map((l) => l.photo));

  // Replace only the demo seller's listings (photos cascade).
  await prisma.listing.deleteMany({ where: { sellerId: seller.id } });

  for (const { photo, hours, ...data } of LISTINGS) {
    await prisma.listing.create({
      data: {
        ...data,
        sellerId: seller.id,
        createdAt: hoursAgo(hours),
        photos: { create: { key: photoKeys.get(photo)!, position: 0 } },
      },
    });
  }

  console.log(`Seeded ${LISTINGS.length} listings for ${DEMO_SELLER.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
