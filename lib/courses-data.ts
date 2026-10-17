export interface Course {
  id: string
  title: string
  category: string
  iconName: string // Lucide icon component name
  level: string
  duration: string
  students: string
  description: string
  longDescription: string
  syllabus: { week: string; title: string; topics: string[] }[]
  whatYouWillLearn: string[]
  prerequisites: string[]
  tools: string[]
  color: string
  bgColor: string
  borderColor: string
  accentColor: string
  colorFrom?: string
  colorTo?: string
  roadmapImage?: string
}

export const courses: Course[] = [
  // Flagship Courses (Homepage)
  {
    id: 'nextjs-mastery',
    title: 'Next.js Course: Full Stack Web Development Training',
    category: 'Development',
    iconName: 'Code',
    level: 'Beginner to Advanced',
    duration: '12 Weeks',
    students: '180+ Enrolled',
    description: 'Master full stack website development in Ghaziabad using Next.js, React.js, Node.js, and MongoDB. Build scalable web applications with Real Projects.',
    longDescription: 'Our Next.js Course offers comprehensive software development training in Ghaziabad designed for students, freshers, and working professionals. You will learn to build high-performance, responsive web applications from scratch. This IT training institute program covers React 19, Next.js App Router, database management, and deployment strategies. We focus on practical coding classes that prepare you for the tech industry, complete with interview preparation and portfolio building.',
    syllabus: [
      { week: 'Weeks 1-3', title: 'React.js & Next.js Fundamentals', topics: ['Server and Client Components architecture', 'React.js hooks and state management', 'Next.js App Router and dynamic routing'] },
      { week: 'Weeks 4-6', title: 'Backend Integration & Databases', topics: ['Connecting MongoDB and Node.js', 'Building secure REST APIs', 'Data fetching and server-side rendering'] },
      { week: 'Weeks 7-9', title: 'Advanced Full Stack Features', topics: ['Authentication and secure login systems', 'Handling API requests and middleware', 'Tailwind CSS for responsive design'] },
      { week: 'Weeks 10-12', title: 'Deployment & Interview Preparation', topics: ['Hosting on Vercel and deployment workflows', 'Performance optimization techniques', 'Technical interview preparation and resume building'] }
    ],
    whatYouWillLearn: [
      'Build production-ready web applications using Next.js and React.js',
      'Implement secure backend APIs using Node.js and MongoDB',
      'Design fully responsive interfaces with Tailwind CSS and HTML5',
      'Deploy applications successfully and manage Git version control'
    ],
    prerequisites: ['Basic HTML5, CSS3, and JavaScript knowledge', 'A computer with an internet connection'],
    tools: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Git', 'GitHub'],
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'hover:border-amber-500/40 group-hover:border-amber-500/50',
    accentColor: 'text-amber-500',
    colorFrom: 'from-amber-500/10',
    colorTo: 'to-yellow-500/10'
  },
  {
    id: 'design-systems',
    title: 'UI UX Course: Professional Web Design Training',
    category: 'Design',
    iconName: 'Layout',
    level: 'Intermediate',
    duration: '8 Weeks',
    students: '120+ Enrolled',
    description: 'Learn professional UI UX design principles, Figma layouts, and responsive design techniques in Ghaziabad with DevForDevs IT Academy.',
    longDescription: 'This UI UX Course in Ghaziabad is structured to teach you the core methodologies of modern user interface and user experience design. Ideal for aspiring designers and frontend developers, our coding classes cover everything from wireframing to high-fidelity prototyping. You will learn how to create user-centric designs, establish scalable design systems, and ensure seamless developer handoff. Through practical assignments and real projects, you will build a professional portfolio that stands out to top employers.',
    syllabus: [
      { week: 'Weeks 1-2', title: 'UI UX Fundamentals & Wireframing', topics: ['Core principles of user experience design', 'Creating effective wireframes and user flows', 'Understanding target audience behaviors'] },
      { week: 'Weeks 3-4', title: 'Figma Mastery & Prototyping', topics: ['Figma interface and essential tools', 'Building interactive prototypes', 'Auto Layout and responsive design elements'] },
      { week: 'Weeks 5-6', title: 'Design Systems & Styling', topics: ['Creating reusable components and tokens', 'Typography, color theory, and accessibility', 'Preparing designs for Tailwind CSS and Bootstrap implementation'] },
      { week: 'Weeks 7-8', title: 'Developer Handoff & Portfolio', topics: ['Exporting assets for web development', 'Collaborating with software developers', 'Finalizing real projects for your professional portfolio'] }
    ],
    whatYouWillLearn: [
      'Design intuitive user interfaces optimized for modern web applications',
      'Master Figma for wireframing, prototyping, and component creation',
      'Establish professional design systems for consistent branding',
      'Bridge the gap between design and frontend development'
    ],
    prerequisites: ['Basic computer literacy', 'An interest in web design and user psychology'],
    tools: ['Figma', 'Adobe Creative Suite', 'Prototyping Tools', 'CSS3 References'],
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'hover:border-purple-500/40 group-hover:border-purple-500/50',
    accentColor: 'text-purple-500',
    colorFrom: 'from-purple-500/10',
    colorTo: 'to-pink-500/10'
  },
  {
    id: 'video-motion',
    title: 'Video Editing Course: Cinematic Production & Media',
    category: 'Production',
    iconName: 'Video',
    level: 'Beginner to Professional',
    duration: '10 Weeks',
    students: '150+ Enrolled',
    description: 'Master professional video editing, cinematic production, and visual storytelling in Ghaziabad at DevForDevs IT Academy.',
    longDescription: 'Our Video Editing Course in Ghaziabad provides in-depth training on industry-standard post-production workflows. Whether you are a student aiming to become a professional editor, a creator, or a digital marketer, this program covers narrative structuring, audio mixing, and color grading. You will work on real projects that teach you how to assemble raw footage into compelling stories, optimized for both digital platforms and professional broadcasting.',
    syllabus: [
      { week: 'Weeks 1-3', title: 'Editing Fundamentals & Workflow', topics: ['Timeline management and workspace setup', 'Essential cutting and pacing techniques', 'Organizing media assets professionally'] },
      { week: 'Weeks 4-6', title: 'Advanced Visual Storytelling', topics: ['B-roll integration and narrative flow', 'Transition effects and visual framing', 'Formatting videos for various screen sizes'] },
      { week: 'Weeks 7-8', title: 'Audio Engineering & Mixing', topics: ['Sound design principles and EQ balancing', 'Syncing multiple audio tracks', 'Noise reduction and voice clarity enhancement'] },
      { week: 'Weeks 9-10', title: 'Color Grading & Final Delivery', topics: ['Color correction and cinematic LUTs', 'Rendering formats and bitrate optimization', 'Publishing workflows for social media and client delivery'] }
    ],
    whatYouWillLearn: [
      'Edit high-quality video content using professional software',
      'Implement cinematic color grading and advanced visual effects',
      'Mix and master audio tracks for clear, professional soundscapes',
      'Export and optimize media for diverse digital platforms'
    ],
    prerequisites: ['A capable computer system for rendering', 'Basic understanding of digital media files'],
    tools: ['Premiere Pro', 'After Effects', 'Media Encoder', 'Audio Editing Software'],
    color: 'text-teal-500',
    bgColor: 'bg-teal-500/10',
    borderColor: 'hover:border-teal-500/40 group-hover:border-teal-500/50',
    accentColor: 'text-teal-500',
    colorFrom: 'from-teal-500/10',
    colorTo: 'to-emerald-500/10'
  },

  // Catalog Courses
  {
    id: 'web-dev',
    title: 'Website Development Course (HTML5, CSS3, JavaScript)',
    category: 'Development',
    iconName: 'Globe',
    level: 'Beginner',
    duration: '6 Weeks',
    students: '100+ Enrolled',
    description: 'Start your software development journey in Ghaziabad. Learn HTML5, CSS3, and JavaScript to build fully responsive websites from scratch.',
    longDescription: 'This Website Development Course in Ghaziabad is the perfect starting point for freshers, school students, and college students entering the IT sector. As Ghaziabad leading programming institute, we teach the foundational building blocks of the web: HTML5, CSS3, and JavaScript. You will learn to construct semantic layouts, apply responsive design techniques using CSS Flexbox and Grid, and add interactive logic with hands-on practice through real projects.',
    syllabus: [
      { week: 'Weeks 1-2', title: 'HTML5 Foundations', topics: ['Semantic HTML tags and web accessibility', 'Structuring web pages effectively', 'Working with forms, media, and tables'] },
      { week: 'Weeks 3-4', title: 'CSS3 & Responsive Design', topics: ['CSS styling properties and selectors', 'Flexbox and CSS Grid layout systems', 'Media queries for mobile-responsive interfaces'] },
      { week: 'Weeks 5-6', title: 'JavaScript Essentials', topics: ['Variables, data types, and functions', 'DOM manipulation and event listeners', 'Deploying static websites to hosting servers'] }
    ],
    whatYouWillLearn: [
      'Write semantic HTML5 code that meets professional web standards',
      'Style elegant, responsive layouts using modern CSS3 techniques',
      'Implement interactive web features using core JavaScript',
      'Publish your finished websites live on the internet using GitHub and deployment tools'
    ],
    prerequisites: ['No prior programming background required', 'A laptop or desktop computer'],
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub', 'VS Code'],
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'hover:border-amber-500/40',
    roadmapImage: '/web development.png',
    accentColor: 'text-amber-500'
  },
  {
    id: 'figma-dev',
    title: 'Figma Course: Professional UI UX Training',
    category: 'Design Systems',
    iconName: 'PenTool',
    level: 'Beginner to Intermediate',
    duration: '8 Weeks',
    students: '80+ Enrolled',
    description: 'Master Figma to design responsive web interfaces, mobile application layouts, and comprehensive design systems.',
    longDescription: 'Our specialized Figma Course equips you with the skills to craft stunning digital products. This program is tailored for creative professionals and developers looking to improve their design workflow. You will explore advanced Figma features, including component variants, auto layout, and collaborative prototyping. By the end of this web design training, you will be able to translate complex user requirements into elegant, interactive designs that are ready for software development training implementation.',
    syllabus: [
      { week: 'Weeks 1-3', title: 'Figma Basics & Auto Layout', topics: ['Navigating the Figma workspace', 'Mastering the Auto Layout system', 'Creating responsive component structures'] },
      { week: 'Weeks 4-5', title: 'Components & Variants', topics: ['Building scalable UI components', 'Managing component states and variants', 'Organizing local variables and styles'] },
      { week: 'Weeks 6-8', title: 'Prototyping & Developer Handoff', topics: ['Creating interactive user flows', 'Preparing design assets for web development', 'Exporting CSS, SVG, and HTML references'] }
    ],
    whatYouWillLearn: [
      'Construct modular, responsive UI components using Figma Auto Layout',
      'Design cohesive branding elements and scalable design systems',
      'Build interactive prototypes for user testing and presentations',
      'Structure high-fidelity layouts optimized for developer handoff'
    ],
    prerequisites: ['Familiarity with visual design principles is helpful', 'A reliable internet connection'],
    tools: ['Figma', 'UI Kits', 'Prototyping Features', 'Design Tokens'],
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    borderColor: 'hover:border-pink-500/40',
    accentColor: 'text-pink-500'
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Development Course (React.js, Tailwind CSS)',
    category: 'Development',
    iconName: 'Code2',
    level: 'Intermediate',
    duration: '10 Weeks',
    students: '120+ Enrolled',
    description: 'Become a skilled frontend developer. Master React.js, Tailwind CSS, and Bootstrap to build dynamic single-page applications.',
    longDescription: 'Elevate your software development training with our intensive Frontend Development Course. Designed for students who have basic web knowledge, these coding classes dive deep into React.js architecture, component lifecycle, and state management. You will learn to utilize Tailwind CSS and Bootstrap to accelerate UI development while maintaining strict responsive design standards. The curriculum includes real projects that mimic industry workflows, ensuring you are prepared for technical interviews and professional frontend engineering roles.',
    syllabus: [
      { week: 'Weeks 1-3', title: 'React.js Fundamentals & Hooks', topics: ['React functional components', 'Managing state with useState and useEffect', 'Handling user inputs and forms'] },
      { week: 'Weeks 4-6', title: 'Advanced Styling & UI Frameworks', topics: ['Implementing Tailwind CSS utility classes', 'Using Bootstrap for rapid prototyping', 'Ensuring cross-browser responsive design'] },
      { week: 'Weeks 7-10', title: 'State Management & API Integration', topics: ['Fetching data from REST APIs', 'Routing with React Router', 'Finalizing and deploying real projects'] }
    ],
    whatYouWillLearn: [
      'Write clean, modular React.js code following industry best practices',
      'Build complex user interfaces quickly using Tailwind CSS and Bootstrap',
      'Connect frontend applications to backend services via REST APIs',
      'Deploy performant, fully accessible web applications'
    ],
    prerequisites: ['Solid understanding of JavaScript, HTML5, and CSS3'],
    tools: ['React.js', 'Tailwind CSS', 'Bootstrap', 'JavaScript', 'Git', 'GitHub'],
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'hover:border-purple-500/40',
    roadmapImage: '/front-end .png',
    accentColor: 'text-purple-500'
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design Course: User Research & Prototyping',
    category: 'Design',
    iconName: 'Compass',
    level: 'Beginner to Intermediate',
    duration: '8 Weeks',
    students: '90+ Enrolled',
    description: 'Study cognitive psychology in design. Learn user research, wireframing, and usability testing to create high-conversion interfaces.',
    longDescription: 'Design is about solving problems. This comprehensive UI UX Course focuses on the analytical side of web design training. You will learn how to conduct user research, create detailed user personas, and map out intuitive navigation flows. Through practical offline coding classes and online modules, you will master the art of translating research data into effective wireframes and interactive prototypes. We emphasize accessibility standards and usability testing to ensure your designs succeed in the real market.',
    syllabus: [
      { week: 'Weeks 1-2', title: 'Design Thinking & User Research', topics: ['Understanding the UX design process', 'Conducting user interviews and surveys', 'Creating user personas and journey maps'] },
      { week: 'Weeks 3-5', title: 'Information Architecture & Wireframing', topics: ['Structuring website navigation systems', 'Sketching low-fidelity wireframes', 'Defining content hierarchy and layout flow'] },
      { week: 'Weeks 6-8', title: 'Usability Testing & Final Delivery', topics: ['Prototyping interactions', 'Conducting A/B testing and usability audits', 'Ensuring WCAG accessibility compliance'] }
    ],
    whatYouWillLearn: [
      'Structure high-fidelity layouts based on visual hierarchy and cognitive speed',
      'Conduct professional user research to identify product vulnerabilities',
      'Design accessible interfaces that cater to diverse user demographics',
      'Audit applications to ensure full WCAG contrast and accessibility compliance'
    ],
    prerequisites: ['No technical background required', 'A keen interest in human-computer interaction'],
    tools: ['Figma', 'Wireframing Software', 'Usability Testing Platforms', 'Survey Tools'],
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'hover:border-orange-500/40',
    accentColor: 'text-orange-500'
  },
  {
    id: 'backend-dev',
    title: 'Backend Development Course (Node.js, Express.js, MongoDB)',
    category: 'Development',
    iconName: 'Server',
    level: 'Intermediate to Advanced',
    duration: '10 Weeks',
    students: '75+ Enrolled',
    description: 'Learn robust server-side programming. Build secure REST APIs and manage databases using Node.js, Express.js, and MongoDB.',
    longDescription: 'Power modern web applications with scalable server architectures. Our Backend Development Course provides extensive training on building stable data pipelines and REST APIs. You will utilize Node.js and Express.js to process server requests, while mastering MongoDB for efficient database management. This IT training institute curriculum emphasizes security protocols, data validation, and cloud deployment, ensuring you write enterprise-grade backend logic necessary for any full-stack career.',
    syllabus: [
      { week: 'Weeks 1-3', title: 'Node.js & Express.js Foundations', topics: ['Setting up a Node.js server environment', 'Routing and middleware configuration', 'Handling HTTP requests and responses'] },
      { week: 'Weeks 4-6', title: 'MongoDB & Data Modeling', topics: ['NoSQL database architecture principles', 'Performing CRUD operations with Mongoose', 'Structuring efficient database schemas'] },
      { week: 'Weeks 7-10', title: 'Security, Authentication & Deployment', topics: ['Implementing JWT secure authentication', 'Protecting REST APIs against common vulnerabilities', 'Deploying backend servers to cloud platforms'] }
    ],
    whatYouWillLearn: [
      'Write secure, structured REST API routers in Node.js and Express.js',
      'Design efficient database schemas using MongoDB and Mongoose',
      'Implement robust user authentication and authorization systems',
      'Manage API environments, error handling, and server deployments'
    ],
    prerequisites: ['Solid JavaScript programming foundation', 'Understanding of basic client-server protocols'],
    tools: ['Node.js', 'Express.js', 'MongoDB', 'Postman', 'Git', 'GitHub'],
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'hover:border-indigo-500/40',
    roadmapImage: '/back end .png',
    accentColor: 'text-indigo-500'
  },
  {
    id: 'fullstack-dev',
    title: 'MERN Stack Course: Complete Software Development Training',
    category: 'Development',
    iconName: 'Cpu',
    level: 'Advanced',
    duration: '12 Weeks',
    students: '140+ Enrolled',
    description: 'Become a highly sought-after MERN Stack developer in Ghaziabad. Build complete software solutions combining MongoDB, Express.js, React.js, and Node.js.',
    longDescription: 'Master the complete lifecycle of software engineering with our premium MERN Stack Course in Ghaziabad at DevForDevs IT Academy. This program bridges the gap between frontend interfaces and backend databases. You will develop comprehensive Real Projects that feature complex state management in React.js, robust routing in Express.js, scalable data storage in MongoDB, and seamless server execution in Node.js. Furthermore, we include extensive interview preparation to help you secure top software engineering roles.',
    syllabus: [
      { week: 'Weeks 1-4', title: 'System Architecture & Database Planning', topics: ['Structuring a complete MERN stack application', 'Designing MongoDB collections and relations', 'Setting up the Node.js and Express.js backend'] },
      { week: 'Weeks 5-8', title: 'API Integration & React.js Frontend', topics: ['Connecting the React frontend to REST APIs', 'Managing global application state', 'Implementing user authentication workflows'] },
      { week: 'Weeks 9-12', title: 'Advanced Features & Project Deployment', topics: ['Handling complex data queries and pagination', 'Finalizing responsive design with Tailwind CSS', 'Deploying the full application and preparing for interviews'] }
    ],
    whatYouWillLearn: [
      'Architect robust full stack applications using the complete MERN technology stack',
      'Create seamless user experiences by integrating frontend forms with backend logic',
      'Secure applications with comprehensive authentication and authorization methods',
      'Deploy production-ready applications with continuous integration practices'
    ],
    prerequisites: ['Proficiency in React.js frontend development', 'Familiarity with Node.js and basic databases'],
    tools: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Git', 'GitHub'],
    color: 'text-teal-500',
    bgColor: 'bg-teal-500/10',
    borderColor: 'hover:border-teal-500/40',
    accentColor: 'text-teal-500'
  },
  {
    id: 'mean-stack',
    title: 'MEAN Stack Course: Enterprise Full Stack Web Development',
    category: 'Development',
    iconName: 'Server',
    level: 'Advanced',
    duration: '12 Weeks',
    students: '90+ Enrolled',
    description: 'Master enterprise full stack software engineering with our MEAN Stack Course in Ghaziabad. Learn MongoDB, Express.js, Angular 19, and Node.js with live projects.',
    longDescription: 'Our MEAN Stack Course in Ghaziabad provides specialized software development training designed for students and working professionals aiming for enterprise IT and banking software roles. Master the complete JavaScript and TypeScript ecosystem across MongoDB, Express.js, Angular, and Node.js. Build enterprise-scale applications with clean architecture, reactive forms, RxJS, and full cloud deployment.',
    syllabus: [
      { week: 'Weeks 1-3', title: 'TypeScript & Angular 19 Architecture', topics: ['Modern TypeScript features', 'Angular Standalone Components and Signals', 'Component data binding and directives'] },
      { week: 'Weeks 4-6', title: 'Reactive Forms & State Management', topics: ['RxJS Observables and operators', 'NgRx state management workflows', 'Angular routing and route guards'] },
      { week: 'Weeks 7-9', title: 'Node.js & Express API Development', topics: ['RESTful API architecture', 'Authentication with JWT and bcrypt', 'Middleware pipelines and error handling'] },
      { week: 'Weeks 10-12', title: 'MongoDB & Cloud Deployment', topics: ['Mongoose data modeling and aggregation', 'Docker containerization', 'Cloud deployment and mock interview preparation'] }
    ],
    whatYouWillLearn: [
      'Build scalable enterprise web applications with Angular 19 and Node.js',
      'Design robust MongoDB schemas and complex aggregation pipelines',
      'Implement secure JWT authentication and role-based access control',
      'Deploy full-stack applications to cloud servers with CI/CD automation'
    ],
    prerequisites: ['JavaScript programming fundamentals', 'Basic understanding of HTML and CSS'],
    tools: ['MongoDB', 'Express.js', 'Angular', 'Node.js', 'TypeScript', 'Tailwind CSS', 'Git'],
    color: 'text-rose-500',
    bgColor: 'bg-rose-500/10',
    borderColor: 'hover:border-rose-500/40',
    accentColor: 'text-rose-500'
  },
  {
    id: 'app-dev',
    title: 'React Native App Development Course',
    category: 'Development',
    iconName: 'Smartphone',
    level: 'Advanced',
    duration: '10 Weeks',
    students: '85+ Enrolled',
    description: 'Build native mobile applications for iOS and Android in Ghaziabad using React Native, JavaScript, and modern mobile deployment workflows.',
    longDescription: 'Expand your development skills into the mobile ecosystem with our React Native App Development Course in Ghaziabad at DevForDevs. Learn to build cross-platform mobile applications using your existing JavaScript and React knowledge. This specialized software development training focuses on mobile-specific UI components, navigation structures, and native device feature integration. You will construct functional mobile applications, engage in intensive real projects, and learn the deployment processes for both the Apple App Store and Google Play Store.',
    syllabus: [
      { week: 'Weeks 1-3', title: 'React Native Basics & Mobile UI', topics: ['Setting up the mobile development environment', 'Using mobile-specific Flexbox layouts', 'Implementing touch interactions and gestures'] },
      { week: 'Weeks 4-6', title: 'Navigation & Device Features', topics: ['Configuring stack and tab navigation', 'Accessing device cameras, locations, and storage', 'Managing local state and async storage'] },
      { week: 'Weeks 7-10', title: 'API Integration & App Store Deployment', topics: ['Connecting mobile applications to backend REST APIs', 'Handling mobile authentication', 'Building release packages and submitting to app stores'] }
    ],
    whatYouWillLearn: [
      'Design fully responsive native mobile app screens across different device sizes',
      'Integrate device-specific hardware features securely within your application',
      'Configure global states and handle network requests smoothly on mobile clients',
      'Publish live mobile applications accurately to commercial app stores'
    ],
    prerequisites: ['Strong knowledge of React.js layout state', 'Proficiency in JavaScript core logic'],
    tools: ['React Native', 'Expo', 'JavaScript', 'Node.js', 'React Navigation', 'GitHub'],
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'hover:border-emerald-500/40',
    accentColor: 'text-emerald-500'
  },
  {
    id: 'video-editing',
    title: 'Advanced Video Editing Course & Content Creation',
    category: 'Production',
    iconName: 'Video',
    level: 'Beginner to Professional',
    duration: '8 Weeks',
    students: '95+ Enrolled',
    description: 'Master professional video editing workflows in Ghaziabad with DevForDevs. Learn timeline pacing, audio engineering, and viral content creation.',
    longDescription: 'Designed for digital marketers, content creators, and media students, this advanced Video Editing Course in Ghaziabad provides practical training on producing high-impact visual content. You will learn the mechanics of storytelling through editing, focusing on assembly workflows, background audio design, and visual transitions at DevForDevs IT Academy.',
    syllabus: [
      { week: 'Weeks 1-3', title: 'Scripting & Visual Assembly', topics: ['Drafting engaging video scripts and storyboards', 'Organizing raw footage into cohesive timelines', 'Mastering the primary editing tools and shortcuts'] },
      { week: 'Weeks 4-5', title: 'Text, Subtitles & Visual Effects', topics: ['Designing dynamic on-screen text and graphics', 'Generating accurate subtitles for social media accessibility', 'Applying custom transition effects seamlessly'] },
      { week: 'Weeks 6-8', title: 'Audio Mixing & Platform Exports', topics: ['Balancing voiceovers with background audio tracks', 'Applying color correction and grading techniques', 'Exporting video in multiple formats and aspect ratios'] }
    ],
    whatYouWillLearn: [
      'Write optimized hooks and compelling video scripts for digital audiences',
      'Create high-impact visual captions and subtitle animations',
      'Assemble professional timelines efficiently from raw video assets',
      'Mix clear vocal tracks and configure accurate platform export settings'
    ],
    prerequisites: ['A computer capable of video processing', 'No prior editing knowledge required'],
    tools: ['Premiere Pro', 'After Effects', 'Media Editing Tools', 'Color Grading Software'],
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'hover:border-amber-500/40',
    accentColor: 'text-amber-500'
  },
  {
    id: 'prompt-engineering',
    title: 'AI Course: Prompt Engineering & Generative Systems',
    category: 'AI Special',
    iconName: 'Cpu',
    level: 'All Levels',
    duration: '4 Weeks',
    students: 'Live & Enrolling',
    description: 'Master Prompt Engineering and artificial intelligence communication. Learn to instruct language models, optimize outputs, and build practical AI solutions.',
    longDescription: 'This intensive AI Course is tailored for students, professionals, and business owners looking to leverage artificial intelligence in their daily workflows. You will study the discipline of Prompt Engineering, learning the techniques necessary to extract highly accurate, structured data from large language models. The syllabus covers prompt architecture, context window management, and practical application integration, making it the premier IT training institute choice for modern AI skills.',
    syllabus: [
      { week: 'Week 1', title: 'Foundations of Prompt Engineering', topics: ['Understanding LLM mechanics and limitations', 'Effective zero-shot and few-shot prompting strategies', 'Defining clear system and user roles'] },
      { week: 'Week 2', title: 'Advanced Prompt Architectures', topics: ['Implementing Chain of Thought reasoning patterns', 'Ensuring consistent output formatting and structuring', 'Using parameters for temperature and context control'] },
      { week: 'Week 3', title: 'System Integration & Use Cases', topics: ['Applying prompts for software development training assistance', 'Automating content generation and data analysis', 'Mitigating prompt injection and security risks'] },
      { week: 'Week 4', title: 'Evaluation & Pipeline Optimization', topics: ['Testing and validating prompt stability', 'Optimizing token usage for cost efficiency', 'Integrating practical AI workflows into real projects'] }
    ],
    whatYouWillLearn: [
      'Write highly deterministic and accurate prompts for complex AI tasks',
      'Optimize language model usage for maximum efficiency and cost-effectiveness',
      'Secure AI implementations against unintended behaviors and exploits',
      'Design advanced logical workflows to automate business and coding processes'
    ],
    prerequisites: ['Basic computer literacy', 'No programming background required, though helpful'],
    tools: ['OpenAI Models', 'Generative AI Tools', 'Prompt Testing Frameworks', 'Data Structuring Formats'],
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'hover:border-amber-500/40 group-hover:border-amber-500/50',
    accentColor: 'text-amber-500',
    colorFrom: 'from-amber-500/10',
    colorTo: 'to-orange-500/10'
  }
]
