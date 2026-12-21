export type ProjectCategory =
  | 'Frontend'
  | 'Full Stack'
  | 'AI'
  | 'Healthcare'
  | 'Interactive Applications';

export type ProjectStatus = 'Completed' | 'In Development';

export interface ArchitectureNode {
  layer: string;
  tech: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  technologies: string[];
  screenshot: string | null;
  screenshotAlt: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  interactiveDemoId?:
    | 'archery'
    | 'tic-tac-toe'
    | 'traffic-signal'
    | 'salary-calculator'
    | 'image-matching'
    | 'lucky-wheel'
    | 'order-billing'
    | 'countdown-timer'
    | 'water-ordering';
  architectureFlow?: ArchitectureNode[];
  caseStudy: {
    problemStatement: string;
    proposedSolution: string;
    keyFeatures: string[];
    myContribution: string[];
    developmentChallenges: string[];
    learningOutcomes: string[];
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  isCurrent: boolean;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  graduationYear: string;
  institution: string;
  location: string;
  status: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  details?: string;
  certificateId?: string;
  credentialUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; iconKey: string }[];
}

export const portfolioConfig = {
  personal: {
    fullName: 'Vaishnavi Anil Waghne',
    displayName: 'Vaishnavi Waghne',
    initials: 'VW',
    professionalTitle: 'Frontend Developer | Full Stack Developer Intern',
    animatedTitles: [
      'Frontend Developer',
      'Full Stack Developer Intern',
      'React Developer',
      'Tech Enthusiast',
    ],
    heroHeadline: "Hello, I'm Vaishnavi Waghne.",
    heroSubheadline:
      'I build intelligent, responsive, and meaningful digital experiences.',
    location: 'Nagpur, Maharashtra, India',
    educationSummary: 'B.Tech in Computer Science Engineering',
    graduationYear: '2027',
    currentInternship: 'AXIOM Techguru',
    careerInterests: [
      'Frontend Development',
      'Full Stack Development',
      'AI-powered Applications',
    ],
    availability: 'Open to Opportunities',
    profilePhotoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.11.16_AM_bd2d287a.jpeg',
    profilePhotoAlt: 'Portrait of Vaishnavi Anil Waghne, Software Developer',
    workspacePhotoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_12.48.42_PM_f627077d.jpeg',
    workspacePhotoAlt:
      'Vaishnavi Anil Waghne coding at her black and lavender developer workspace',
    aboutIntro:
      'I am a passionate Computer Science Engineering student and Full Stack Development Intern with a strong interest in frontend development, modern web technologies, and AI-powered applications. I enjoy transforming creative ideas into functional, user-friendly digital solutions. My goal is to continuously learn, solve real-world problems, and grow as a software engineer.',
    personalInterests: [
      { name: 'Technology', detail: 'Trying out new web frameworks and dev tools' },
      { name: 'Programming', detail: 'Building clean UIs, APIs, and interactive web apps' },
      { name: 'Dancing', detail: 'Recharging away from the screen through rhythm and movement' },
      { name: 'Creativity', detail: 'Sketching out layouts and turning rough ideas into clean UI' },
      { name: 'Continuous Learning', detail: 'Picking up Angular, the MEAN stack, and practical AI features' },
    ],
  },

  links: {
    email: 'atg.vaishnaviwaghne@gmail.com',
    githubUsername: 'vaishnaviwaghne6-hash',
    githubUrl: 'https://github.com/vaishnaviwaghne6-hash',
    linkedinUrl: 'https://www.linkedin.com/in/vaishnavi-waghne-aa593339a',
    resumeFilename: 'Vaishnavi_Anil_Waghne_Resume.html',
  },

  skills: [
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'What I use to build responsive web and mobile UIs',
      items: [
        { name: 'HTML5', iconKey: 'html' },
        { name: 'CSS3', iconKey: 'css' },
        { name: 'JavaScript', iconKey: 'javascript' },
        { name: 'TypeScript', iconKey: 'typescript' },
        { name: 'React.js', iconKey: 'react' },
        { name: 'React Native', iconKey: 'mobile' },
        { name: 'Bootstrap', iconKey: 'bootstrap' },
        { name: 'Tailwind CSS', iconKey: 'tailwind' },
        { name: 'Material UI', iconKey: 'mui' },
        { name: 'Redux Toolkit', iconKey: 'redux' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'Server-side logic, APIs, and auth',
      items: [
        { name: 'Node.js', iconKey: 'node' },
        { name: 'Express.js', iconKey: 'express' },
        { name: 'REST APIs', iconKey: 'api' },
        { name: 'JWT Authentication', iconKey: 'auth' },
      ],
    },
    {
      id: 'database',
      title: 'Databases',
      subtitle: 'Structured SQL and NoSQL data storage',
      items: [
        { name: 'MySQL', iconKey: 'mysql' },
        { name: 'MongoDB', iconKey: 'mongodb' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Daily editor, version control, API testing, and hosting',
      items: [
        { name: 'Git', iconKey: 'git' },
        { name: 'GitHub', iconKey: 'github' },
        { name: 'VS Code', iconKey: 'vscode' },
        { name: 'Postman', iconKey: 'postman' },
        { name: 'Vercel', iconKey: 'vercel' },
        { name: 'Expo', iconKey: 'expo' },
      ],
    },
    {
      id: 'learning',
      title: 'Currently Learning',
      subtitle: 'What I am exploring next',
      items: [
        { name: 'Angular', iconKey: 'angular' },
        { name: 'MEAN Stack', iconKey: 'mean' },
        { name: 'Advanced AI Integration', iconKey: 'ai' },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      id: 'axiom-techguru',
      company: 'AXIOM Techguru',
      role: 'Full Stack Development Intern',
      period: 'Current Internship',
      location: 'Nagpur, Maharashtra, India',
      isCurrent: true,
      responsibilities: [
        'Developed responsive frontend interfaces using React.js.',
        'Worked on healthcare application dashboards.',
        'Created and tested REST APIs.',
        'Integrated frontend applications with backend services.',
        'Worked with MySQL and MongoDB.',
        'Explored React Native mobile application development.',
        'Participated in technical demonstrations and presentations.',
        'Worked on AI-powered healthcare functionality.',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      id: 'btech-cse',
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science Engineering',
      graduationYear: 'Expected 2027',
      institution: 'B.Tech CSE · Nagpur',
      location: 'Nagpur, Maharashtra, India',
      status: 'Pursuing',
    },
  ] as EducationItem[],

  // Editable certifications list — add verified certifications here when ready.
  certifications: [
    {
      id: 'skill-nation-digital-marketing-ai',
      title: 'Digital Marketing Using AI',
      issuer: 'Skill Nation',
      date: '20 May 2026',
      details: '3 Hour Live Workshop · Conducted by Mr. Navin Parmar',
      certificateId: 'NP-6DA821',
    },
  ] as CertificationItem[],

  featuredProjects: [
    {
      id: 'elitecare-ai',
      title: 'EliteCare AI',
      subtitle: 'Healthcare Web App',
      shortDescription:
        'A healthcare app with separate patient and doctor dashboards, appointment booking, medical records, AI health chat, report analysis, and quick emergency access.',
      categories: ['Full Stack', 'AI', 'Healthcare', 'Frontend'],
      status: 'In Development',
      technologies: [
        'React.js',
        'TypeScript',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'MySQL',
        'AI Integration',
      ],
      screenshot: '/src/assets/images/elitecare_ai_preview_1796729680049.jpg',
      screenshotAlt: 'EliteCare AI healthcare dashboard interface preview',
      githubUrl: null,
      liveDemoUrl: null,
      architectureFlow: [
        {
          layer: 'Client UI',
          tech: 'React.js + TypeScript + Tailwind',
          detail: 'Separate role views for patients and doctors with appointment and report screens.',
        },
        {
          layer: 'API Layer',
          tech: 'Node.js + Express REST APIs',
          detail: 'Handles booking workflows, patient records, and medical report uploads.',
        },
        {
          layer: 'AI Layer',
          tech: 'AI Health Assistant',
          detail: 'Summarizes report inputs and answers general health questions clearly.',
        },
        {
          layer: 'Data Storage',
          tech: 'MySQL + MongoDB',
          detail: 'Stores structured appointment schedules alongside medical records and chat history.',
        },
      ],
      caseStudy: {
        problemStatement:
          'Patients and doctors end up juggling separate apps just to book visits, check old lab reports, and track prescriptions.',
        proposedSolution:
          'Bringing patient and doctor dashboards into one place with appointment scheduling, organized medical records, an AI health assistant, report analysis, and emergency contacts.',
        keyFeatures: [
          'Separate dashboards for patients and doctors',
          'Appointment booking and schedule management',
          'Medical records and prescription storage',
          'AI health assistant and lab report summary',
          'Quick-access emergency services panel',
        ],
        myContribution: [
          'Built responsive patient and doctor dashboard screens in React.js',
          'Created and tested REST APIs for appointments and patient data',
          'Hooked up frontend views with backend endpoints and database tables',
          'Worked on the AI health assistant and medical report features',
        ],
        developmentChallenges: [
          'Fitting a lot of clinical data onto one screen without making it feel cluttered',
          'Keeping role-based views in sync between patients and doctors',
          'Making sure AI health responses stay clear and easy to understand',
        ],
        learningOutcomes: [
          'Structuring multi-role React dashboards',
          'Connecting React frontends to REST APIs, MySQL, and MongoDB',
          'Building practical AI workflows for healthcare data',
        ],
      },
    },
    {
      id: 'proctorguard',
      title: 'ProctorGuard',
      subtitle: 'Online Exam Platform',
      shortDescription:
        'An online exam app built for secure remote tests with timed sessions and automated proctoring checks.',
      categories: ['Full Stack', 'AI', 'Frontend'],
      status: 'In Development',
      technologies: [
        'React.js',
        'TypeScript',
        'Node.js',
        'Express.js',
        'JWT Authentication',
        'MongoDB',
      ],
      screenshot: '/src/assets/images/proctorguard_preview_1796729680328.jpg',
      screenshotAlt: 'ProctorGuard secure online examination workspace preview',
      githubUrl: null,
      liveDemoUrl: null,
      architectureFlow: [
        {
          layer: 'Exam UI',
          tech: 'React.js + TypeScript',
          detail: 'Timed question view with persistent answer state and navigation controls.',
        },
        {
          layer: 'Auth & Guard',
          tech: 'JWT Authentication',
          detail: 'Verifies student and examiner roles before starting or submitting a test.',
        },
        {
          layer: 'Proctoring API',
          tech: 'Node.js + Express.js',
          detail: 'Logs session events, tab switches, and submission timestamps.',
        },
        {
          layer: 'Database',
          tech: 'MongoDB',
          detail: 'Stores question sets, active test attempts, and proctoring logs.',
        },
      ],
      caseStudy: {
        problemStatement:
          'Online tests need a calm, reliable interface for students while still catching tab switches and keeping sessions secure.',
        proposedSolution:
          'Built a timed online exam portal with JWT login, clear question navigation, and automated proctoring checks running in the background.',
        keyFeatures: [
          'JWT login for students and exam admins',
          'Clean timed exam screen with question navigator',
          'Automated proctoring checks and event logging',
          'Structured answer submission and review',
        ],
        myContribution: [
          'Built the student exam screen and question state tracking in React',
          'Set up JWT-protected backend routes for exam sessions',
          'Worked on proctoring checks and session event logging',
        ],
        developmentChallenges: [
          'Preventing students from losing answers or timer state on an accidental refresh',
          'Keeping proctoring alerts clear without distracting the test-taker',
        ],
        learningOutcomes: [
          'Token-based auth and protected routes with JWT',
          'Keeping exam timers and React state reliable',
        ],
      },
    },
    {
      id: 'society-management-system',
      title: 'Society Management System',
      subtitle: 'Housing Society Portal',
      shortDescription:
        'A web portal for housing societies to handle resident records, maintenance requests, notices, and daily admin work.',
      categories: ['Full Stack', 'Frontend'],
      status: 'In Development',
      technologies: [
        'React.js',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MySQL',
        'REST APIs',
      ],
      screenshot: '/src/assets/images/society_mgmt_preview_1796729681570.jpg',
      screenshotAlt: 'Society Management System residential portal preview',
      githubUrl: null,
      liveDemoUrl: null,
      architectureFlow: [
        {
          layer: 'Portal UI',
          tech: 'React.js + Tailwind CSS',
          detail: 'Resident directory, notice board, and maintenance ticket submission views.',
        },
        {
          layer: 'REST API',
          tech: 'Node.js + Express.js',
          detail: 'Routes for resident lookups, notice publishing, and ticket status updates.',
        },
        {
          layer: 'Relational DB',
          tech: 'MySQL',
          detail: 'Links flats, residents, maintenance tickets, and billing history cleanly.',
        },
      ],
      caseStudy: {
        problemStatement:
          'Most residential societies still manage maintenance complaints, notices, and resident records across paper registers and chat groups.',
        proposedSolution:
          'Put resident directories, maintenance tickets, and society notices into one straightforward portal for admins and residents.',
        keyFeatures: [
          'Resident and flat/unit directory',
          'Maintenance request tracking with status updates',
          'Community notice board for announcements',
          'Admin tools for day-to-day society tasks',
        ],
        myContribution: [
          'Built the resident directory and maintenance ticket screens',
          'Connected frontend forms and tables to Express APIs and MySQL',
          'Added clear status workflows for open and resolved tickets',
        ],
        developmentChallenges: [
          'Structuring clean MySQL relationships across flats, residents, and tickets',
          'Keeping data-heavy admin tables readable on smaller screens',
        ],
        learningOutcomes: [
          'Designing relational MySQL schemas for real workflows',
          'Form validation and responsive admin layouts',
        ],
      },
    },
    {
      id: 'pulsecheck',
      title: 'PulseCheck',
      subtitle: 'Health Tracking App',
      shortDescription:
        'A health tracker for logging BMI, blood pressure, and blood glucose with simple charts and personalized insights.',
      categories: ['Frontend', 'Healthcare'],
      status: 'In Development',
      technologies: [
        'React.js',
        'TypeScript',
        'Tailwind CSS',
        'Material UI',
        'REST APIs',
      ],
      screenshot: '/src/assets/images/pulsecheck_preview_1796729681630.jpg',
      screenshotAlt: 'PulseCheck health analytics dashboard preview',
      githubUrl: null,
      liveDemoUrl: null,
      architectureFlow: [
        {
          layer: 'Vitals Input',
          tech: 'React.js + TypeScript',
          detail: 'Validated forms for height, weight, blood pressure, and glucose levels.',
        },
        {
          layer: 'Dashboard UI',
          tech: 'Tailwind CSS + Material UI',
          detail: 'Color-independent range indicators, BMI status, and trend cards.',
        },
        {
          layer: 'API Sync',
          tech: 'REST APIs',
          detail: 'Saves logged readings and fetches personalized insight summaries.',
        },
      ],
      caseStudy: {
        problemStatement:
          'Tracking BMI, blood pressure, and blood sugar numbers on your own is hard when raw numbers do not tell you what is normal or trending.',
        proposedSolution:
          'Built a clean tracker where users log daily vitals, see where their numbers fall against reference ranges, and get tailored health insights.',
        keyFeatures: [
          'BMI calculator with clear range indicators',
          'Blood pressure (systolic/diastolic) log and trends',
          'Blood glucose tracking with reference thresholds',
          'Tailored insight cards based on logged vitals',
        ],
        myContribution: [
          'Built vital entry forms and summary metric cards',
          'Created responsive range bars and trend views for mobile and desktop',
          'Added validation so invalid readings are caught early',
        ],
        developmentChallenges: [
          'Showing healthy vs. high ranges clearly without relying only on colors',
          'Keeping multiple vital charts uncluttered on one screen',
        ],
        learningOutcomes: [
          'Clear numeric formatting and accessible health charts',
          'Clean client-side validation for medical inputs',
        ],
      },
    },
  ] as ProjectItem[],

  interactiveProjects: [
    {
      id: 'archery-game',
      title: 'Archery Game',
      subtitle: 'Target Precision Mini-Game',
      shortDescription:
        'A React target game with a moving bullseye, accuracy scoring, and arrow attempt tracking.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'JavaScript', 'CSS3', 'State Management'],
      screenshot: null,
      screenshotAlt: 'Archery Game interactive preview',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'archery',
      caseStudy: {
        problemStatement:
          'Wanted to practice real-time movement, hit detection, and game loops in React without pulling in a game engine.',
        proposedSolution:
          'Built a moving archery target board where players aim, shoot, and score points based on which ring they hit.',
        keyFeatures: [
          'Moving concentric bullseye target',
          'Ring-based scoring (100, 50, 20 points)',
          'Shot counter and quick reset',
        ],
        myContribution: [
          'Built the target movement, click hit-detection, and scoring logic in React',
        ],
        developmentChallenges: [
          'Measuring exact click distance from the center of a moving target',
        ],
        learningOutcomes: [
          'Handling browser coordinates and smooth animation loops in React',
        ],
      },
    },
    {
      id: 'tic-tac-toe',
      title: 'Tic-Tac-Toe',
      subtitle: 'Two-Player Board Game',
      shortDescription:
        'Classic Tic-Tac-Toe with turn tracking, win-line highlights, draw detection, and instant reset.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS'],
      screenshot: null,
      screenshotAlt: 'Tic-Tac-Toe game interface',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'tic-tac-toe',
      caseStudy: {
        problemStatement:
          'Building clean game state rules with instant visual feedback when someone wins or draws.',
        proposedSolution:
          'Created a 3x3 React board that checks winning lines after every move, keeps score, and resets in one click.',
        keyFeatures: [
          'Win-line detection and highlight',
          'Draw handling and X/O score tally',
          'One-click round reset',
        ],
        myContribution: [
          'Wrote the board state logic, win checker, and grid UI',
        ],
        developmentChallenges: [
          'Locking the board once a round ends without cluttering the state',
        ],
        learningOutcomes: [
          'Clean immutable array updates and derived state in React',
        ],
      },
    },
    {
      id: 'traffic-signaling-system',
      title: 'Traffic Signaling System',
      subtitle: 'Timed Signal Simulator',
      shortDescription:
        'A traffic light simulator that cycles through Red, Green, and Yellow with countdown timers and manual controls.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'JavaScript', 'useEffect Timers', 'CSS3'],
      screenshot: null,
      screenshotAlt: 'Traffic Signaling System simulator',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'traffic-signal',
      caseStudy: {
        problemStatement:
          'Handling timed light transitions cleanly inside React without timers overlapping or leaking.',
        proposedSolution:
          'Built a Red → Green → Yellow cycle with live countdowns and manual pause or phase-switch buttons.',
        keyFeatures: [
          'Automatic light cycling (Red → Green → Yellow)',
          'Live countdown per signal',
          'Manual pause/resume and phase jump buttons',
        ],
        myContribution: [
          'Implemented the timer cycle with proper cleanup on pause or unmount',
        ],
        developmentChallenges: [
          'Avoiding stale state inside setInterval when switching lights manually',
        ],
        learningOutcomes: [
          'Timer cleanup and predictable state transitions in React hooks',
        ],
      },
    },
    {
      id: 'salary-calculator',
      title: 'Salary Calculator',
      subtitle: 'Pay & Deduction Breakdown',
      shortDescription:
        'A payroll calculator that breaks down basic pay, allowances, tax/PF deductions, and net take-home salary.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS'],
      screenshot: null,
      screenshotAlt: 'Salary Calculator interface',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'salary-calculator',
      caseStudy: {
        problemStatement:
          'Making it easy to see how basic pay, HRA, allowances, and deductions add up to monthly and annual take-home pay.',
        proposedSolution:
          'Built an instant calculator that updates monthly and yearly breakdowns live as you type.',
        keyFeatures: [
          'Live inputs for Basic, HRA, allowances, and deductions',
          'Monthly and annual take-home summary',
          'Clean tabular number formatting',
        ],
        myContribution: [
          'Built controlled inputs, validation, and live pay breakdown formulas',
        ],
        developmentChallenges: [
          'Handling blank or edge-case inputs cleanly without NaN glitches',
        ],
        learningOutcomes: [
          'Controlled form inputs and derived math in TypeScript',
        ],
      },
    },
    {
      id: 'image-matching-application',
      title: 'Image Matching Application',
      subtitle: 'Memory Card Game',
      shortDescription:
        'A card-flipping memory puzzle that tracks moves, matched pairs, and shuffles cards on every round.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'JavaScript', 'CSS3'],
      screenshot: null,
      screenshotAlt: 'Image Matching Application grid',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'image-matching',
      caseStudy: {
        problemStatement:
          'Stopping players from flipping a third card while two mismatched cards are briefly shown before flipping back.',
        proposedSolution:
          'Built a shuffled pair grid with a short comparison lock during mismatches and live move tracking.',
        keyFeatures: [
          'Fresh card shuffle every game',
          'Move counter and matched-pair tracker',
          'Board lock while mismatched cards flip back',
        ],
        myContribution: [
          'Wrote the card shuffle, match check timeout, and completion state',
        ],
        developmentChallenges: [
          'Preventing rapid clicks from breaking card flip timing',
        ],
        learningOutcomes: [
          'Managing async timeouts and click locks in React',
        ],
      },
    },
    {
      id: 'lucky-wheel',
      title: 'Lucky Wheel',
      subtitle: 'Prize & Decision Spinner',
      shortDescription:
        'A spinning wheel built with SVG and CSS transforms that lands accurately on the winning slice and logs past spins.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'CSS3 Transforms', 'SVG'],
      screenshot: null,
      screenshotAlt: 'Lucky Wheel spinner application',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'lucky-wheel',
      caseStudy: {
        problemStatement:
          'Making sure the slice under the pointer actually matches the winner calculated in code.',
        proposedSolution:
          'Mapped cumulative rotation degrees directly to SVG wheel slices so the animation and result always agree.',
        keyFeatures: [
          'Smooth CSS wheel rotation',
          'Accurate slice-to-angle winner math',
          'Recent spin history log',
        ],
        myContribution: [
          'Drew the SVG wheel slices and wrote the rotation angle math',
        ],
        developmentChallenges: [
          'Making each new spin rotate forward instead of snapping backward',
        ],
        learningOutcomes: [
          'SVG geometry and syncing CSS transitions with React state',
        ],
      },
    },
    {
      id: 'order-billing-system',
      title: 'Order Billing System',
      subtitle: 'Cart & Receipt Generator',
      shortDescription:
        'A fast billing screen for adding items, tweaking quantities, applying tax and discounts, and viewing a clean receipt.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS'],
      screenshot: null,
      screenshotAlt: 'Order Billing System receipt view',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'order-billing',
      caseStudy: {
        problemStatement:
          'Handling item quantities, taxes, and receipt totals cleanly on a single screen without clutter.',
        proposedSolution:
          'Built a side-by-side item picker and live receipt that updates subtotals, GST, and grand totals as items change.',
        keyFeatures: [
          'Quick item add and quantity +/- buttons',
          'Live subtotal, tax, and total calculation',
          'Clean itemized bill view',
        ],
        myContribution: [
          'Built the cart state, bill math, and responsive receipt UI',
        ],
        developmentChallenges: [
          'Avoiding decimal rounding drift across line items and tax',
        ],
        learningOutcomes: [
          'Cart state updates and clean currency formatting',
        ],
      },
    },
    {
      id: 'countdown-timer',
      title: 'Countdown Timer',
      subtitle: 'Custom Timer Tool',
      shortDescription:
        'A countdown timer with quick presets, custom minute inputs, start/pause/reset buttons, and completion alerts.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'TypeScript', 'Web Audio / Visual Alert'],
      screenshot: null,
      screenshotAlt: 'Countdown Timer utility interface',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'countdown-timer',
      caseStudy: {
        problemStatement:
          'Keeping a countdown accurate while letting users pause, resume, or switch durations smoothly.',
        proposedSolution:
          'Built a preset and custom-minute timer with tabular digits, a progress indicator, and start/pause/reset controls.',
        keyFeatures: [
          'Quick presets and custom minute input',
          'Start, pause, and reset buttons',
          'Progress bar and alert when time is up',
        ],
        myContribution: [
          'Wrote the countdown loop, time formatter, and alert state',
        ],
        developmentChallenges: [
          'Pausing and resuming cleanly without losing remaining seconds',
        ],
        learningOutcomes: [
          'Time formatting and clean timer controls in React',
        ],
      },
    },
    {
      id: 'purified-water-ordering-system',
      title: 'Purified Water Ordering System',
      subtitle: 'Water Jar Delivery App',
      shortDescription:
        'A booking app for ordering purified water jars, picking container sizes and delivery slots, and checking totals.',
      categories: ['Frontend', 'Interactive Applications'],
      status: 'Completed',
      technologies: ['React.js', 'Bootstrap / Tailwind CSS', 'Form Validation'],
      screenshot: null,
      screenshotAlt: 'Purified Water Ordering System interface',
      githubUrl: null,
      liveDemoUrl: null,
      interactiveDemoId: 'water-ordering',
      caseStudy: {
        problemStatement:
          'Making recurring water jar orders simple with clear pricing and delivery slot choices instead of back-and-forth calls.',
        proposedSolution:
          'Built a quick order flow where users pick jar sizes, delivery frequency, and address details with instant confirmation.',
        keyFeatures: [
          'Container choices (20L jar, 10L dispenser, 1L case)',
          'Delivery slot and schedule picker',
          'Live price summary and validated checkout form',
        ],
        myContribution: [
          'Built the product cards, order calculator, and delivery form validation',
        ],
        developmentChallenges: [
          'Catching missing address or quantity fields with helpful inline errors',
        ],
        learningOutcomes: [
          'Booking flows and multi-field form validation in React',
        ],
      },
    },
  ] as ProjectItem[],
};

export const allProjects: ProjectItem[] = [
  ...portfolioConfig.featuredProjects,
  ...portfolioConfig.interactiveProjects,
];

/**
 * Generates a grounded, plain-text knowledge base strictly from portfolioConfig
 * so the AI assistant and AI search never hallucinate external facts.
 */
export function buildVerifiedPortfolioContext(): string {
  const { personal, skills, experience, education, certifications, featuredProjects, interactiveProjects, links } =
    portfolioConfig;

  const skillSummary = skills
    .map((cat) => `- ${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`)
    .join('\n');

  const expSummary = experience
    .map(
      (exp) =>
        `- ${exp.role} at ${exp.company} (${exp.period}, ${exp.location}):\n  ${exp.responsibilities
          .map((r) => `  * ${r}`)
          .join('\n')}`
    )
    .join('\n');

  const eduSummary = education
    .map(
      (edu) =>
        `- ${edu.degree} in ${edu.field} (${edu.graduationYear}) — ${edu.location} [Institution note: ${edu.institution}]`
    )
    .join('\n');

  const certSummary =
    certifications.length > 0
      ? certifications
          .map(
            (c) =>
              `- ${c.title} (${c.issuer}, ${c.date}${c.details ? `, ${c.details}` : ''}${
                c.certificateId ? `, ID: ${c.certificateId}` : ''
              })`
          )
          .join('\n')
      : 'None listed yet.';

  const featuredSummary = featuredProjects
    .map(
      (p) =>
        `- [ID: ${p.id}] ${p.title} (${p.subtitle}) | Status: ${p.status} | Categories: ${p.categories.join(', ')} | Stack: ${p.technologies.join(', ')}\n  Description: ${p.shortDescription}`
    )
    .join('\n');

  const interactiveSummary = interactiveProjects
    .map(
      (p) =>
        `- [ID: ${p.id}] ${p.title} (${p.subtitle}) | Status: ${p.status} | Stack: ${p.technologies.join(', ')} | ${p.shortDescription}`
    )
    .join('\n');

  return `VERIFIED PORTFOLIO PROFILE FOR ${personal.fullName.toUpperCase()}
Professional Title: ${personal.professionalTitle}
Location: ${personal.location}
Education: ${personal.educationSummary}, Expected Graduation ${personal.graduationYear}
Current Internship: ${personal.currentInternship}
Career Interests: ${personal.careerInterests.join(', ')}
Availability: ${personal.availability}
Contact Email: ${links.email || 'Available via Contact Form'}

About:
${personal.aboutIntro}

Personal Interests: ${personal.personalInterests.map((i) => i.name).join(', ')}

Technical Skills:
${skillSummary}

Professional Experience:
${expSummary}

Education:
${eduSummary}

Certifications:
${certSummary}

Featured Projects (Currently In Development):
${featuredSummary}

React Interactive Projects (Completed):
${interactiveSummary}`;
}
