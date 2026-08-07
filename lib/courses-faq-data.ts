export interface CourseFaqItem {
  question: string
  answer: string
}

export const courseFaqs: CourseFaqItem[] = [
  {
    question: 'What makes DevForDevs courses different from standard pre-recorded video tutorials?',
    answer:
      'Unlike massive open online courses (MOOCs) with passive video libraries, DevForDevs provides an intensive, live mentorship model. You write code daily, push to GitHub, get 1-on-1 video code reviews, and jump on live debugging screen-shares whenever you get stuck. You graduate with production-ready SaaS projects, not just basic todo-list apps.',
  },
  {
    question: 'Do I need prior coding background or a Computer Science degree to join?',
    answer:
      'No prior degree is required! Our foundational tracks (HTML5, CSS3, JavaScript) start completely from scratch. We have successfully trained college students, freshers, career switchers from non-IT backgrounds, and working professionals leveling up to full-stack engineering.',
  },
  {
    question: 'What tech stack is taught in the 2026 Full-Stack & MERN courses?',
    answer:
      'We teach the cutting-edge 2026 industry stack: React 19, Next.js 15 (App Router & Server Actions), Node.js, Express.js, TypeScript, MongoDB, Supabase / PostgreSQL, Tailwind CSS, Docker, and AI-assisted development tools. You will understand both monolithic and serverless architectures.',
  },
  {
    question: 'What kind of real projects and portfolio will I build during the program?',
    answer:
      'You will build 4+ enterprise-scale applications: a Full-Stack E-Commerce SaaS with payments, a School ERP Management System, an AI-powered Web App using LLMs, and a real-time collaborative workspace. Every project is deployed live on Vercel or cloud servers with complete source code on GitHub.',
  },
  {
    question: 'Do you provide job placement assistance, mock interviews, and resume reviews?',
    answer:
      'Yes! Every enrolled student goes through our Career Acceleration Sprint, which includes: 1-on-1 technical mock interviews, Data Structures & Algorithms (DSA) foundational drills, portfolio optimization, LinkedIn profile review, and direct candidate recommendations to partnering tech agencies and startups.',
  },
  {
    question: 'What are the batch timings and format (Online vs Offline)?',
    answer:
      'We provide both interactive live online classes (with session recordings provided afterwards) and offline coaching sessions. You can choose between Weekday Daily Sprints (Monday–Friday) or Weekend Executive Masterclasses (Saturday–Sunday) to fit your personal schedule.',
  },
  {
    question: 'Will I receive an industry-recognized certificate upon completion?',
    answer:
      'Yes. Upon submitting and passing all production project milestones and capstone code reviews, you receive an official DevForDevs Industry Certificate of Completion with a unique verification link to add to your LinkedIn profile and resume.',
  },
]
