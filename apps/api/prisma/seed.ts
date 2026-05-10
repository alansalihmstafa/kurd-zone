import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { CATEGORIES, KURDISTAN_CITIES, PROVINCES } from "@kurdzone/shared";

const prisma = new PrismaClient();

async function main() {
  console.log("→ Seeding provinces & cities…");
  for (const p of PROVINCES) {
    await prisma.province.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        nameEn: p.name.en, nameAr: p.name.ar, nameCkb: p.name.ckb, nameKmr: p.name.kmr,
      },
    });
  }
  for (const c of KURDISTAN_CITIES) {
    const province = await prisma.province.findUnique({ where: { slug: c.province.toLowerCase() } });
    if (!province) continue;
    await prisma.city.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        slug: c.slug,
        nameEn: c.name.en, nameAr: c.name.ar, nameCkb: c.name.ckb, nameKmr: c.name.kmr,
        lat: c.lat, lng: c.lng,
        provinceId: province.id,
      },
    });
  }

  console.log("→ Seeding categories…");
  for (const cat of CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        slug: cat.slug, icon: cat.icon,
        nameEn: cat.name.en, nameAr: cat.name.ar, nameCkb: cat.name.ckb, nameKmr: cat.name.kmr,
      },
    });
  }

  console.log("→ Seeding demo users…");
  const pwd = (s: string) => bcrypt.hashSync(s, 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@kurdzone.com" },
    update: {},
    create: { email: "admin@kurdzone.com", name: "Kurd Zone Admin", role: "ADMIN", passwordHash: pwd("Admin@123"), emailVerified: true },
  });

  const sellerUser = await prisma.user.upsert({
    where: { email: "seller@kurdzone.com" },
    update: {},
    create: { email: "seller@kurdzone.com", name: "Hewlêr Electronics", role: "SELLER", passwordHash: pwd("Seller@123"), emailVerified: true },
  });

  const seller = await prisma.sellerProfile.upsert({
    where: { userId: sellerUser.id },
    update: {},
    create: {
      userId: sellerUser.id,
      storeName: "Hewlêr Electronics",
      storeSlug: "hewler-electronics",
      description: "Premium electronics from the heart of Kurdistan.",
      status: "APPROVED",
      verified: true,
    },
  });

  const driverUser = await prisma.user.upsert({
    where: { email: "driver@kurdzone.com" },
    update: {},
    create: { email: "driver@kurdzone.com", name: "Aram Driver", role: "DRIVER", passwordHash: pwd("Driver@123"), emailVerified: true },
  });
  await prisma.driverProfile.upsert({
    where: { userId: driverUser.id },
    update: {},
    create: { userId: driverUser.id, vehicleType: "car", licensePlate: "ERB-1234" },
  });

  const customer = await prisma.user.upsert({
    where: { email: "customer@kurdzone.com" },
    update: {},
    create: { email: "customer@kurdzone.com", name: "Shilan Customer", role: "CUSTOMER", passwordHash: pwd("Customer@123"), emailVerified: true },
  });

  // address for customer
  const erbil = await prisma.city.findUnique({ where: { slug: "erbil" } });
  if (erbil) {
    const existing = await prisma.address.findFirst({ where: { userId: customer.id } });
    if (!existing) {
      await prisma.address.create({
        data: {
          userId: customer.id, fullName: customer.name, phone: "+9647500000000",
          cityId: erbil.id, area: "Italian Village", street: "100m Road", landmark: "Near Family Mall", isDefault: true,
        },
      });
    }
  }

  console.log("→ Seeding products…");
  const sample = [
    { cat: "phones",      title: "Galaxy Edge Pro 5G",         brand: "Samsung",  price: 1299000, img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=900" },
    { cat: "phones",      title: "iPhone 15 Pro Max 256GB",     brand: "Apple",    price: 1899000, img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=900" },
    { cat: "electronics", title: "Sony WH-1000XM5 Headphones",  brand: "Sony",     price: 489000,  img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900" },
    { cat: "electronics", title: "MacBook Air M3 13-inch",      brand: "Apple",    price: 1799000, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900" },
    { cat: "gaming",      title: "PlayStation 5 Slim Bundle",   brand: "Sony",     price: 759000,  img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=900" },
    { cat: "gaming",      title: "Xbox Series X 1TB",           brand: "Microsoft",price: 689000,  img: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=900" },
    { cat: "watches",     title: "Apple Watch Series 9",        brand: "Apple",    price: 549000,  img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900" },
    { cat: "fashion",     title: "Premium Kurdish Jacket",      brand: "KurdWear", price: 79000,   img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900" },
    { cat: "shoes",       title: "Nike Air Max 270",            brand: "Nike",     price: 159000,  img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900" },
    { cat: "home",        title: "Modern Living Sofa Set",      brand: "HomePro",  price: 999000,  img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900" },
    { cat: "beauty",      title: "Luxury Skincare Set",         brand: "AuraLab",  price: 89000,   img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900" },
    { cat: "sports",      title: "Carbon Mountain Bike",        brand: "Trek",     price: 1299000, img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=900" },
  ];
  for (const s of sample) {
    const cat = await prisma.category.findUnique({ where: { slug: s.cat } });
    if (!cat) continue;
    const slug = s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60);
    await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        slug, title: s.title, brand: s.brand,
        description: `${s.title} — premium quality, official warranty, ships across Kurdistan from ${seller.storeName}.`,
        basePrice: s.price,
        compareAtPrice: Math.round(s.price * 1.15),
        stock: 25,
        images: [s.img, s.img + "&q=80"],
        videos: [],
        sellerId: seller.id,
        categoryId: cat.id,
        featured: Math.random() > 0.4,
        rating: 4 + Math.random(),
        reviewCount: Math.floor(20 + Math.random() * 200),
        soldCount: Math.floor(10 + Math.random() * 500),
      },
    });
  }

  console.log(`✓ Done. Demo accounts:
   admin@kurdzone.com    / Admin@123
   seller@kurdzone.com   / Seller@123
   driver@kurdzone.com   / Driver@123
   customer@kurdzone.com / Customer@123`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
