import { ArrowUp } from 'lucide-react';
import { profileData } from '@/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-silver/15 bg-obsidian py-10">
      <div className="container-editorial flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="font-mono text-xs text-ash">
          © {new Date().getFullYear()} {profileData.name}. All rights reserved.
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 self-start sm:self-auto font-mono text-xs uppercase tracking-[0.16em] text-silver hover:text-platinum transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
