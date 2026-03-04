import { prisma } from '@/lib/prisma';
import { LandingPage } from '@/components/landing-page';

export default async function HomePage() {
  const apps = await prisma.application.findMany({
    where: { isActive: true },
    include: {
      versions: {
        where: { isLatest: true },
        take: 1,
      },
    },
  });

  const totalDownloads = await prisma.appVersion.aggregate({
    _sum: { downloads: true },
  });

  return (
    <LandingPage
      apps={apps.map((app) => ({
        id: app.id,
        name: app.name,
        slug: app.slug,
        description: app.description,
        category: app.category,
        latestVersion: app.versions[0]?.version || null,
      }))}
      totalDownloads={totalDownloads._sum.downloads || 0}
    />
  );
}
