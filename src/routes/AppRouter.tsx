import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RouteFallback } from '@/components/feedback/RouteFallback';
import { MainLayout } from '@/layouts/MainLayout';

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((mod) => ({ default: mod.HomePage }))
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((mod) => ({ default: mod.ProjectDetailPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage }))
);

export function AppRouter() {
  return (
    <MainLayout>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}
