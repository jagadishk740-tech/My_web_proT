import { ThemeProvider } from 'next-themes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
      <div className="min-h-[100dvh] flex flex-col bg-background text-foreground transition-colors duration-300">
        <Navbar />
        <main className="w-full flex-1">
          {/* Home — full viewport height */}
          <section id="home" className="scroll-mt-20 min-h-[calc(100dvh-80px)] flex items-center w-full max-w-[1200px] mx-auto px-6 lg:px-8">
            <Home />
          </section>

          {/* Divider */}
          <div className="w-full max-w-[1200px] mx-auto px-6 lg:px-8">
            <hr className="border-border/40" />
          </div>

          {/* Projects */}
          <section id="projects" className="scroll-mt-20 w-full max-w-[1200px] mx-auto px-6 lg:px-8">
            <Projects />
          </section>

          {/* Divider */}
          <div className="w-full max-w-[1200px] mx-auto px-6 lg:px-8">
            <hr className="border-border/40" />
          </div>

          {/* About */}
          <section id="about" className="scroll-mt-20 w-full max-w-[1200px] mx-auto px-6 lg:px-8">
            <About />
          </section>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
