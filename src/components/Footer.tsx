import { Mail } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="w-full py-8 px-6 lg:px-8 max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 mt-auto border-t border-border/40">
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-sm text-muted-foreground text-center md:text-left">
        <div className="flex items-center gap-2 font-medium text-foreground">
          <span className="text-base">✦</span>
          <span>K Jagadish</span>
        </div>
        <span className="hidden md:inline text-border">&bull;</span>
        <span>&copy; {new Date().getFullYear()}</span>
      </div>

      <div className="flex items-center gap-4">
        <a
          href="mailto:jagadeshk740@gmail.com"
          aria-label="Email"
          className="flex items-center justify-center w-10 h-10 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 hover:bg-foreground/5 transition-all"
        >
          <Mail className="w-4 h-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/k-jagadish-92484a236/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex items-center justify-center w-10 h-10 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 hover:bg-foreground/5 transition-all"
        >
          <FaLinkedinIn className="w-4 h-4" />
        </a>
      </div>
    </footer>
  );
}
