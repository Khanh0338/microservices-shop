const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const mobile = await prisma.category.upsert({
    where: { slug: "mobile" },
    update: {},
    create: { name: "Điện thoại", slug: "mobile", description: "Điện thoại smartphone" }
  });

  const laptop = await prisma.category.upsert({
    where: { slug: "laptop" },
    update: {},
    create: { name: "Laptop", slug: "laptop", description: "Máy tính xách tay" }
  });

  await prisma.product.createMany({
    data: [
      { name: "iPhone 15 Pro", slug: "iphone-15-pro", price: 27990000, stock: 50, categoryId: mobile.id },
      { name: "Samsung Galaxy S24", slug: "samsung-s24", price: 22990000, stock: 30, categoryId: mobile.id },
      { name: "MacBook Pro M3", slug: "macbook-pro-m3", price: 52990000, stock: 20, categoryId: laptop.id },
      { name: "Dell XPS 15", slug: "dell-xps-15", price: 35990000, stock: 15, categoryId: laptop.id },
    ],
    skipDuplicates: true
  });

  console.log("✅ Seed thành công!");
}

main().catch(console.error).finally(() => prisma.$disconnect());