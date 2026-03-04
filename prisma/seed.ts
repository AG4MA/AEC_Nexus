import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';

async function seed() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const existingAdmin = await prisma.user.findUnique({
    where: { email: 'admin@aecnexus.com' },
  });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        email: 'admin@aecnexus.com',
        password: await hashPassword('admin123'),
        name: 'Admin AEC Nexus',
        role: 'admin',
      },
    });
    console.log('✅ Admin user created (admin@aecnexus.com / admin123)');
  } else {
    console.log('ℹ️ Admin user already exists');
  }

  // Create demo applications
  const apps = [
    {
      name: 'Share Parsing',
      slug: 'share-parsing',
      description: 'Strumento per il parsing e l\'analisi di documenti tecnici condivisi nei cantieri',
      category: 'construction',
    },
  ];

  for (const appData of apps) {
    const existing = await prisma.application.findUnique({
      where: { slug: appData.slug },
    });

    if (!existing) {
      await prisma.application.create({ data: appData });
      console.log(`✅ App "${appData.name}" created`);
    } else {
      console.log(`ℹ️ App "${appData.name}" already exists`);
    }
  }

  console.log('🎉 Seeding complete!');
}

seed()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
