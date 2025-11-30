const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Start seeding...');

  // 1. Seed Categories
  const categoriesData = [
    { name: 'T-Shirt', slug: 'quan-ao' },
    { name: 'Cap', slug: 'quan-ao' },
    { name: 'Polo', slug: 'quan-ao' },
  ];

  const categories = await prisma.category.createMany({
    data: categoriesData,
    skipDuplicates: true,
  });

  console.log(`✅ Seeded ${categoriesData.length} categories`);

  // Lấy lại categories để dùng id
  const allCategories = await prisma.category.findMany();

  // 2. Seed Products + Colors + Images + Variants
  for (let i = 1; i <= 5; i++) {
    const category = allCategories[i % allCategories.length]; // gán theo vòng

    const product = await prisma.product.create({
      data: {
        name: `Product ${i}`,
        description: `Mô tả chi tiết cho sản phẩm ${i}`,
        categoryId: category.id,
        isActive: true,
        isDeletedAt: false,

        colors: {
          create: [
            {
              color: 'Red',
              images: {
                create: [
                  {
                    imageUrl: `https://picsum.photos/seed/${i}red1/400/400`,
                    order: 1,
                  },
                  {
                    imageUrl: `https://picsum.photos/seed/${i}red2/400/400`,
                    order: 2,
                  },
                ],
              },
              variants: {
                create: [
                  { size: 'M', price: 100000 + i * 1000, stock: 5 + i },
                  { size: 'L', price: 110000 + i * 1000, stock: 8 + i },
                ],
              },
            },
            {
              color: 'Blue',
              images: {
                create: [
                  {
                    imageUrl: `https://picsum.photos/seed/${i}blue1/400/400`,
                    order: 1,
                  },
                  {
                    imageUrl: `https://picsum.photos/seed/${i}blue2/400/400`,
                    order: 2,
                  },
                ],
              },
              variants: {
                create: [
                  { size: 'M', price: 120000 + i * 1000, stock: 6 + i },
                  { size: 'L', price: 130000 + i * 1000, stock: 9 + i },
                ],
              },
            },
          ],
        },
      },
      include: {
        colors: {
          include: {
            images: true,
            variants: true,
          },
        },
        category: true,
      },
    });

    console.log(
      `✅ Created product ${product.name} (category: ${product.category.name})`
    );
  }

  console.log('🌱 Seeding completed.');
}

main()
  .catch((e) => {
    console.error('❌ Error while seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
