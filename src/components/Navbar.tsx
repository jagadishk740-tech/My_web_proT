import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const navItems = [
  { id: 'home',     label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about',    label: 'About' },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted]           = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => setMounted(true), []);

  // Track which section is in view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/20">
      <div className="w-full max-w-[1200px] mx-auto py-5 px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 font-medium text-lg tracking-tight hover:opacity-80 transition-opacity"
        >
          <span className="text-xl">✦</span>
          <span>K Jagadish</span>
        </button>

        <nav className="flex items-center gap-6 md:gap-8">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`text-sm transition-colors hover:text-foreground ${
                activeSection === id
                  ? 'text-foreground font-medium underline underline-offset-4 decoration-border'
                  : 'text-muted-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-foreground/5"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
