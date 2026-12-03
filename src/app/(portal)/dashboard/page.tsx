import { DashboardView } from '@/components/dashboard/dashboard-view';
import { fetchMetrics, fetchSchools } from '@/lib/worker';
import { getSessionFromRequest } from '@/lib/session';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = await getSessionFromRequest({ cookies: cookieStore });
  const role = (session?.role as string) || 'super_admin';

  const [metrics, schools] = await Promise.all([fetchMetrics(), fetchSchools()]);

  return (
    <DashboardView
      role={role}
      metrics={metrics}
      trend={metrics.historical_trends ?? []}
      recentSchools={schools.slice(0, 4).map((school) => ({
        id: school.id,
        name: school.name,
        location: school.location,
        is_active: school.is_active,
      }))}
    />
  );
}
