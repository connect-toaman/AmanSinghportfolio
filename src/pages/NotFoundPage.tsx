import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/seo/PageMeta';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function NotFoundPage() {
  return (
    <section className="w-full min-h-[calc(100svh-var(--nav-height))] flex flex-col justify-center py-20">
      <div className="container-editorial flex flex-col items-start">
        <PageMeta title="404 — Page Not Found" />
        <span className="font-mono text-xs uppercase tracking-[0.24em] text-ash">Error 404</span>
        <h1 className="mt-3 text-4xl sm:text-6xl font-display font-bold text-platinum">
          Route not found
        </h1>
        <p className="mt-4 max-w-md text-silver">
          The requested view does not exist in this portfolio.
        </p>
        <div className="mt-8">
          <Link to="/">
            <MagneticButton variant="primary">Return Home</MagneticButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
