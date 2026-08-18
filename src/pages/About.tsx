import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';

const skills = [
  'AI Automation',
  'HTML/CSS/JS',
  'PYTHON',
  'Custom AI Agents',
  'AI Website Chat Widgets',
  'AI Voice Agents',
  'n8n Workflow Automation',
  'Claude Code',
  'Go High Level Automations',
  'Supabase DB',
  'REST APIs',
  'Webhooks Integration',
  'CRM Automation',
  'MCP',
  'Website Development',
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-16 lg:py-24 w-full max-w-3xl"
    >
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">About Me</h1>
      </div>

      <div className="space-y-6 mb-12">
        <p className="text-lg text-muted-foreground leading-relaxed">
          I'm <span className="text-foreground font-medium">Jagadish</span>, an{' '}
          <span className="text-foreground font-medium">AI Automation Specialist</span> passionate
          about helping businesses streamline operations, improve customer experiences, and scale
          faster with intelligent automation.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          I design and build custom AI solutions including AI website chat widgets, AI voice agents,
          workflow automations, CRM integrations, AI sales systems, and modern business websites. My
          goal is to eliminate repetitive work so businesses can focus on growth while AI handles
          the routine.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          I enjoy solving complex business challenges by combining AI with practical automation.
          Every solution I build is designed to save time, reduce costs, improve efficiency, and
          deliver measurable business value.

          I'm always excited to collaborate with businesses looking to automate their operations,
          improve customer engagement, and leverage AI for sustainable growth.
        </p>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-6 text-foreground">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map(skill => (
            <span
              key={skill}
              className="px-4 py-2 border border-border text-sm font-medium rounded-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Contact</h2>
        <p className="text-muted-foreground mb-8 text-lg leading-relaxed">

        </p>
        <div className="flex flex-col gap-5">
          <a
            href="mailto:jagadeshk740@gmail.com"
            className="inline-flex items-center text-sm font-medium hover:text-muted-foreground transition-colors w-fit group"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-full border border-border mr-3 group-hover:border-foreground/40 group-hover:bg-foreground/5 transition-all">
              <Mail className="w-4 h-4" />
            </span>
            jagadeshk740@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/k-jagadish-92484a236/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-medium hover:text-muted-foreground transition-colors w-fit group"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-full border border-border mr-3 group-hover:border-foreground/40 group-hover:bg-foreground/5 transition-all">
              <FaLinkedin className="w-4 h-4" />
            </span>
            linkedin.com/in/k-jagadish-92484a236
          </a>
        </div>
      </div>
    </motion.div>
  );
}
