import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Home() {
  return (
    <div className="flex-1 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12 w-full py-16 lg:py-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 flex flex-col items-start text-left max-w-2xl"
      >
        <h1 className="text-4xl md:text-5xl lg:text-[4rem] font-bold tracking-tight mb-6 leading-tight">
          Hello, I'm <br className="hidden md:block" /> K Jagadish
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
          Specializing in AI automation and building intelligent agentic AI systems that automate workflows and solve real business problems.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => scrollTo('about')}
            className="inline-flex items-center justify-center px-6 py-3 rounded-none border border-foreground bg-foreground text-background hover:bg-foreground/90 text-sm font-medium transition-all duration-300"
          >
            View About <ArrowRight className="ml-2 w-4 h-4" />
          </button>
          <a
            href="https://www.linkedin.com/in/k-jagadish-92484a236/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-none border border-foreground hover:bg-foreground/5 text-foreground text-sm font-medium transition-all duration-300"
          >
            Contact Me <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex-shrink-0 flex justify-center w-full lg:w-auto"
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-foreground/5 blur-2xl scale-110" />
          <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border border-border/60 shadow-2xl">
            <img
              src="/profile.jpeg"
              alt="K Jagadish"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-3 -right-3 w-8 h-8 border-r-2 border-b-2 border-foreground/30" />
          <div className="absolute -top-3 -left-3 w-8 h-8 border-l-2 border-t-2 border-foreground/30" />
        </div>
      </motion.div>
    </div>
  );
}
