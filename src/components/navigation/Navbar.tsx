import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { MonogramLogo } from '@/components/ui/MonogramLogo';
import { MobileDrawer, type NavItem } from '@/components/navigation/MobileDrawer';

const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (href: string) => {
    const hash = href.replace('/', '');
    if (location.pathname !== '/') {
      navigate(href);
      return;
    }
    const target = document.querySelector(hash);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-30 border-b border-silver/10 bg-obsidian/70 backdrop-blur-md">
        <div className="container-editorial flex h-[var(--nav-height)] items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 text-platinum hover:text-silver transition-colors shrink-0"
            aria-label="Aman Kumar Singh Home"
          >
            <MonogramLogo size={34} />
            <span className="hidden lg:inline whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-silver">
              Aman Kumar Singh
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-silver hover:text-platinum transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('/#contact');
              }}
              className="hidden sm:inline-flex whitespace-nowrap items-center border border-silver/30 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-platinum hover:border-platinum hover:bg-platinum hover:text-obsidian transition-colors"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-silver/20 text-platinum hover:border-platinum lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={NAV_ITEMS}
        onNavigate={handleNavigate}
      />
    </>
  );
}
