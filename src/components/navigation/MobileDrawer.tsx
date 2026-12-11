import { useEffect } from 'react';
import { X } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  onNavigate: (href: string) => void;
}

export function MobileDrawer({ open, onClose, items, onNavigate }: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian/95 backdrop-blur-xl p-6 md:hidden"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-ash">Navigation</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-silver/20 text-platinum hover:border-platinum transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Mobile sections" className="flex flex-col gap-6">
        {items.map((item, idx) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.href);
              onClose();
            }}
            className="group flex items-baseline gap-4 text-3xl font-display font-medium text-platinum hover:text-silver transition-colors"
          >
            <span className="font-mono text-xs text-ash">0{idx + 1}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="border-t border-silver/15 pt-4 font-mono text-xs text-ash">
        Aman Kumar Singh — Portfolio
      </div>
    </div>
  );
}
