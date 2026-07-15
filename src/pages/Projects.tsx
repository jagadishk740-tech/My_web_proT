import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'AI Website Development',
    featured: true,
    desc: 'Design and develop fast, modern, and responsive business websites enhanced with AI-powered features such as intelligent chat widgets, lead capture, appointment booking, and automation to improve user experience and conversions.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'OpenAI', 'n8n'],
    impact: ['Professional, high-converting design', 'Mobile-friendly and SEO optimized', 'AI-powered customer engagement', 'Fast loading performance'],
    videoUrl: 'https://www.loom.com/share/ff85230c119743ad8abcf1b438f378fd',
  },
  {
    id: 2,
    title: 'Google Review Automation',
    featured: false,
    desc: 'Automate review requests through SMS, email, or WhatsApp after a customer interaction, helping businesses collect more Google reviews, strengthen their online reputation, and increase local search visibility.',
    technologies: ['n8n', 'Google Business Profile', 'Twilio/Email', 'OpenAI', 'CRM Integration'],
    impact: ['Increase positive Google reviews', 'Improve local SEO rankings', 'Automate review follow-ups', 'Build customer trust and credibility'],
    videoUrl: 'https://www.loom.com/share/d6e9f3c627d5452abfb19a25a7fbb987',
  },
  {
    id: 5,
    title: 'AI Voice Receptionist',
    featured: false,
    desc: 'An AI phone assistant that answers calls, handles FAQs, qualifies leads, and schedules appointments without human intervention.',
    technologies: ['Retel AI', 'Vapi', 'OpenAI', 'n8n', 'Twilio'],
    impact: ['Never miss a customer call', '24/7 availability', 'Reduced staffing costs'],
    videoUrl: 'https://www.loom.com/share/ce27830de6a4487cb2ffc49047a9203c',
  },
  {
    id: 3,
    title: 'Competitor Review Automation',
    featured: false,
    desc: 'Automatically monitor competitors\' Google reviews, detect unhappy customers, and generate personalized AI-powered outreach messages to help businesses win new clients.',
    technologies: ['n8n', 'Claude AI', 'Google Maps', 'Instagram API', 'Facebook API'],
    impact: ['Monitors competitor Google reviews', 'Detects 1–2 star reviews', 'AI analyzes customer complaints', 'Generates personalized outreach', 'Supports Instagram & Facebook'],
  },
  {
    id: 4,
    title: 'AI Website Chat Widget',
    featured: false,
    desc: 'An intelligent AI chatbot that answers customer questions 24/7, captures leads, qualifies prospects, and books appointments automatically.',
    technologies: ['OpenAI', 'n8n', 'WhatsApp/Website', 'Vector Database'],
    impact: ['Instant customer support', 'Higher lead conversion', 'Reduced support workload'],
  },
  {
    id: 6,
    title: 'AI Workflow Automation',
    featured: false,
    desc: 'Automated repetitive business workflows by connecting multiple applications using n8n.',
    technologies: ['n8n', 'APIs', 'Webhooks'],
    impact: ['Lead routing', 'Email automation', 'CRM updates & data sync'],
  },
  {
    id: 7,
    title: 'CRM Automation',
    featured: false,
    desc: 'Automatically capture leads, update CRM records, send follow-ups, and notify sales teams.',
    technologies: ['n8n', 'CRM APIs', 'OpenAI'],
    impact: ['Faster lead response', 'Zero manual data entry', 'Better sales tracking'],
  },
  {
    id: 8,
    title: 'AI Legal Research Agent',
    featured: false,
    desc: 'An AI-powered legal research assistant that searches legal documents, retrieves relevant information with citations, and accelerates legal research.',
    technologies: ['OpenAI', 'Vector Database', 'RAG Pipeline'],
    impact: ['Faster legal research', 'Accurate citations', 'Document intelligence'],
  },
];

export default function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-16 lg:py-24 w-full"
    >
      <div className="max-w-3xl mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Projects</h1>
        <p className="text-muted-foreground text-lg">
          AI automation solutions I have built — from intelligent chatbots to end-to-end workflow automation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="group flex flex-col border border-border bg-card p-6 md:p-8 hover:border-foreground/40 transition-colors duration-300"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="text-lg font-semibold group-hover:text-primary transition-colors leading-snug">
                {p.title}
              </h3>
              {p.featured && (
                <span className="shrink-0 text-xs px-2.5 py-1 border border-foreground/30 text-foreground/70 rounded-sm">
                  Featured
                </span>
              )}
            </div>

            <p className="text-muted-foreground text-sm mb-5 leading-relaxed flex-1">{p.desc}</p>

            <div className="mb-5">
              <p className="text-xs font-medium text-foreground/50 uppercase tracking-widest mb-2">Technologies</p>
              <div className="flex flex-wrap gap-2">
                {p.technologies.map(tech => (
                  <span key={tech} className="text-xs px-2.5 py-1 bg-muted text-muted-foreground rounded-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-foreground/50 uppercase tracking-widest mb-2">Business Impact</p>
              <ul className="space-y-1">
                {p.impact.map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="w-3 h-3 shrink-0 text-foreground/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {p.videoUrl && (
              <div className="mt-5 pt-5 border-t border-border/40">
                <a
                  href={p.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Play className="w-3 h-3" />
                  Watch Video
                </a>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
