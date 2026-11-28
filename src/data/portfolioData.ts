export type Discipline = 'graphic' | 'uiux' | 'games' | 'coding' | 'renders';

export type FilterDiscipline = 'all' | Discipline;

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'primary' | 'secondary';
  download?: string;
}

export interface GraphicPage {
  src: string;
  label: string;
  caption: string;
}

export interface GraphicDetails {
  swatches: { name: string; hex: string }[];
  typefaces: { role: string; family: string; sample: string }[];
  printSpecs: string;
  pdfUrl?: string;
  pdfDownloadName?: string;
  pages?: GraphicPage[];
}

export interface UiUxDetails {
  screens: {
    id: string;
    label: string;
    viewport: 'desktop' | 'mobile';
    summary: string;
    highlights: string[];
    metrics: { label: string; value: string }[];
  }[];
  designTokens: { name: string; value: string }[];
}

export interface GameScreenshot {
  src: string;
  caption: string;
}

export interface GameDetails {
  engine: string;
  platform: string;
  playtime: string;
  demoType: 'spacewars' | 'rocketship';
  embedUrl?: string;
  embedWidth?: number;
  embedHeight?: number;
  itchUrl?: string;
  screenshots?: GameScreenshot[];
  controls: string[];
  mechanics: string[];
}

export interface CodingScreenshot {
  src: string;
  label: string;
  caption: string;
}

export interface CodingDetails {
  language: string;
  architecture: string;
  benchmarks: { label: string; value: string }[];
  screenshots?: CodingScreenshot[];
  files: {
    filename: string;
    language: string;
    code: string;
  }[];
}

export interface RenderDetails {
  software: string;
  lighting: string;
  style: string;
  resolution: string;
  backdropIndex: number;
  palette: { name: string; hex: string }[];
  highlights: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  discipline: Discipline;
  disciplineLabel: string;
  year: string;
  role: string;
  client: string;
  featuredSpan?: boolean;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  customPlate?: 'vespera' | 'vectordrift' | 'vellum';
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  impactMetrics: { label: string; value: string }[];
  tools: string[];
  links: ProjectLink[];
  graphicDetails?: GraphicDetails;
  uiuxDetails?: UiUxDetails;
  gameDetails?: GameDetails;
  codingDetails?: CodingDetails;
  renderDetails?: RenderDetails;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  notes: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_studio_workspace_1795836059792.jpg';
export const RESUME_PDF_URL = '/assets/aistudio/Prajit.R_ResumeIntern_52808cc4.pdf';
export const RESUME_PREVIEW_IMAGE = '/assets/aistudio/resume_pages/page_01.png';
export const RESUME_PDF_FILENAME = 'Prajit_R_Resume.pdf';

export const PROFILE = {
  name: 'Prajit R',
  role: 'Computer Science & Design Student · Internship Applicant',
  location: 'Chennai, Tamil Nadu, India',
  phone: '7010769221',
  availability: 'Seeking Software Development, Game Design & Creative Technology Internships',
  email: 'prajitraghuraman@gmail.com',
  headline: 'Prajit R',
  lead: 'Second-year B.E. Computer Science and Design student at Rajalakshmi Engineering College crafting UI/UX prototypes, 2D games, web & database systems, 3D models, and visual design.',
  aboutParagraphs: [
    'I am a second-year B.E. Computer Science and Design student at Rajalakshmi Engineering College in Chennai with a CGPA of 8.38/10 through Semester 2. My practice bridges software engineering and creative technology—spanning Python, C, C#, PHP/MySQL web systems, game engines, 3D modeling, and digital design.',
    'From prototyping mindful mobile experiences in Figma and Illustrator to building 2D games in Unity 6 and Python, I enjoy turning ideas into clean, functional, user-focused products. I am actively seeking an internship to apply my technical and design skills while gaining real-world industry experience.',
  ],
  metrics: [
    { value: '8.38/10', label: 'B.E. CGPA (Through Sem 2)' },
    { value: '5', label: 'Core Creative & Tech Domains' },
    { value: '4+', label: 'Engines & Design Suites' },
    { value: '15+', label: 'Languages, Tools & Frameworks' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/prajit53' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prajit-r-810794386/' },
    { label: 'Itch.io', href: 'https://diskodev.itch.io' },
    { label: 'Behance', href: 'https://behance.net' },
  ],
};

export const PROCESS_STEPS = [
  {
    step: '01',
    label: 'Step 1',
    title: 'Understand & Research',
    description:
      'Break down user pain points, gameplay loops, or system data flows to define a clear problem before opening any tool.',
  },
  {
    step: '02',
    label: 'Step 2',
    title: 'Design & Wireframe',
    description:
      'Craft visual layouts, custom icons, typography, and interactive screen flows in Figma, Illustrator, and Photoshop.',
  },
  {
    step: '03',
    label: 'Step 3',
    title: 'Build & Program',
    description:
      'Develop responsive code, database schemas, and game mechanics using Python, C#, Unity 6, Godot, PHP, and MySQL.',
  },
  {
    step: '04',
    label: 'Step 4',
    title: 'Test & Refine',
    description:
      'Iterate on usability feedback, edge cases, and visual polish with patience and close attention to detail.',
  },
];

export const SERVICE_PILLARS = [
  {
    title: 'UI/UX Design',
    discipline: 'uiux' as FilterDiscipline,
    description:
      'Designing intuitive mobile and web prototypes in Figma and Illustrator with thoughtful controls, clean tabs, and mindful user flows.',
  },
  {
    title: 'Graphic Design & Media',
    discipline: 'graphic' as FilterDiscipline,
    description:
      'Creating editorial magazines, illustrated children’s books, visual identities, and digital edits using Adobe Photoshop, Illustrator, Premiere Pro, and DaVinci Resolve.',
  },
  {
    title: 'Game Design & 3D',
    discipline: 'games' as FilterDiscipline,
    description:
      'Building playable 2D games and 3D visual assets using Unity 6, Unreal Engine 5, Godot, Blender, C#, and Python.',
  },
  {
    title: 'Web & Database Systems',
    discipline: 'coding' as FilterDiscipline,
    description:
      'Developing structured full-stack web applications with HTML, CSS, PHP, MySQL triggers, hashed authentication, and role-based access.',
  },
  {
    title: 'Programming & CS Core',
    discipline: 'coding' as FilterDiscipline,
    description:
      'Grounded in Data Structures, Object-Oriented Programming, and DBMS across Python, C, and C# for clean software architecture.',
  },
  {
    title: '3D Modeling & Renders',
    discipline: 'renders' as FilterDiscipline,
    description:
      'Crafting stylized low-poly dioramas, Minecraft-style atmospheric scenes, and clay prop studies in Blender with custom lighting.',
  },
];

export const DISCIPLINE_FILTERS: { id: FilterDiscipline; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'games', label: 'Games' },
  { id: 'coding', label: 'Coding Projects' },
  { id: 'graphic', label: 'Graphic Design' },
  { id: 'renders', label: '3D Renders' },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'reelio-app',
    title: 'Reelio — Video Entertainment App',
    subtitle: 'Mobile video app UI/UX prototype with mindful Stop screens & custom icons',
    discipline: 'uiux',
    disciplineLabel: 'UI/UX Design',
    year: '2025',
    role: 'UI/UX Designer (Team of 2)',
    client: 'Computer Science & Design Project',
    featuredSpan: false,
    image: '/src/assets/images/project_uiux_transit_1795836062713.jpg',
    summary:
      'Mobile video platform prototype featuring Home, Video, Shorts, and Account screens, visible like/dislike counts, bespoke vector icons, and a customizable Stop screen for reel and watch-time limits.',
    challenge:
      'Modern video apps like YouTube hide dislike counts and encourage endless doomscrolling through short-form reels without helping viewers pause intentionally.',
    approach:
      'Created intuitive category tabs, bespoke vector icons, transparent visible like and dislike counters, and a customizable Stop screen allowing users to set personal reel counts and time limits.',
    outcome:
      'Delivered a complete interactive multi-screen Figma prototype addressing real user frustration around transparency and digital wellbeing.',
    impactMetrics: [
      { value: '4 Core', label: 'Mobile App Views' },
      { value: 'Team of 2', label: 'Collaborative Build' },
      { value: 'Stop Mode', label: 'Reel & Time Limits' },
    ],
    tools: ['Figma', 'Adobe Illustrator', 'UI/UX Prototyping', 'Custom Iconography'],
    links: [
      { label: 'View Prototype Overview', url: 'https://figma.com', kind: 'primary' },
      { label: 'Icon & Screen Notes', url: 'https://behance.net', kind: 'secondary' },
    ],
    uiuxDetails: {
      screens: [
        {
          id: 'reelio-feed',
          label: 'Home, Video & Shorts',
          viewport: 'mobile',
          summary:
            'Streamlined video discovery with intuitive category tabs, crisp custom vector iconography, and transparent visible like and dislike counts on every video.',
          highlights: [
            'Visible like and dislike counts restore quick viewer quality signals',
            'Custom Adobe Illustrator icons keep tab navigation instantly recognizable',
            'Clean separation between long-form Videos, Shorts, and Account controls',
          ],
          metrics: [
            { label: 'Core Flows', value: 'Home / Video / Shorts / Account' },
            { label: 'Tools Used', value: 'Figma & Illustrator' },
          ],
        },
        {
          id: 'reelio-stop',
          label: 'Mindful Stop Screen',
          viewport: 'desktop',
          summary:
            'A customizable digital wellbeing checkpoint where viewers set personal reel caps and daily watch-time limits to prevent unintentional binge scrolling.',
          highlights: [
            'User-defined reel limit and session timer thresholds',
            'Gentle full-screen Stop prompt encourages intentional breaks',
            'Directly solves common dark patterns found in mainstream video feeds',
          ],
          metrics: [
            { label: 'Control Modes', value: 'Reel Cap + Timer' },
            { label: 'Focus', value: 'Healthy Retention' },
          ],
        },
      ],
      designTokens: [
        { name: '--reelio-surface', value: '#16115E' },
        { name: '--reelio-panel', value: '#3730AA' },
        { name: '--reelio-coral', value: '#FF653F' },
        { name: '--reelio-gold', value: '#FFC85C' },
      ],
    },
  },
  {
    id: 'medisync-records',
    title: 'Medisync — Patient Records System',
    subtitle: 'Full-stack PHP & MySQL clinical records web app with RBAC & version history',
    discipline: 'coding',
    disciplineLabel: 'Coding Projects',
    year: '2026',
    role: 'Full-Stack & Database Developer (Team of 2)',
    client: 'CS23332 DBMS Mini-Project · REC Chennai',
    featuredSpan: false,
    image: '/assets/aistudio/Screenshot_2026-11-25_073626_f6c83d71.png',
    summary:
      'Web-based Patient Records Management System built by Prajit R and Raqib Ahmed centralizing patient profiles, visits, allergies, and lab results in a normalized 12-table MySQL schema. Includes hashed-password login, Admin/Doctor role-based access, multi-filter search, soft deactivation, and NULL-safe MySQL update triggers logging version history.',
    challenge:
      'Clinics relying on paper folders or disconnected spreadsheets face slow record lookups, inconsistent duplicates, and zero auditability when a consultation diagnosis, lab result, or allergy entry is edited after the fact.',
    approach:
      'Engineered a three-layer architecture (HTML/CSS/JS frontend, PHP server-side validation and role checks, and a normalized MySQL database named medical_records separating users, doctors, patients, visits, allergies, lab_tests, and lab_results). Implemented bcrypt password hashing, session ID regeneration, prepared SQL statements, soft patient deactivation, and BEFORE UPDATE triggers using MySQL’s NULL-safe equality (<=>) operator to snapshot prior values as JSON into dedicated history tables.',
    outcome:
      'Delivered a clean multi-role web application verified across 12 functional test scenarios—covering Admin vs. Doctor permission boundaries, multi-criteria patient filtering, soft deactivation without data loss, and automatic version history tracking with editor metadata and change reasons.',
    impactMetrics: [
      { value: '12 Tables', label: 'Core + History Schema' },
      { value: 'NULL-Safe', label: 'MySQL Audit Triggers' },
      { value: 'RBAC', label: 'Admin & Doctor Roles' },
    ],
    tools: ['PHP', 'MySQL', 'HTML5 & CSS3', 'SQL Triggers'],
    links: [
      { label: 'View on GitHub', url: 'https://github.com/prajit53', kind: 'primary' },
    ],
    codingDetails: {
      language: 'PHP, MySQL 8, HTML5, CSS3 & JavaScript',
      architecture: 'Layered Browser UI → PHP Prepared Statements & RBAC → Normalized MySQL + History Triggers',
      benchmarks: [
        { label: 'Versioned Tables', value: 'Visits · Labs · Allergies' },
        { label: 'Auth & Queries', value: 'Hashed + Prepared SQL' },
        { label: 'Deletion Model', value: 'Soft Deactivation' },
      ],
      screenshots: [
        {
          src: '/assets/aistudio/Screenshot_2026-11-25_073626_f6c83d71.png',
          label: 'Admin Dashboard',
          caption: 'Post-login landing dashboard displaying active patient/doctor totals, quick actions, and recently registered patients.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-11-25_073605_28a107ca.png',
          label: 'Secure Login',
          caption: 'Entry point verifying hashed passwords against active user accounts with generic auth errors and session regeneration.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-11-25_073650_e9a5055c.png',
          label: 'Patient List & Search',
          caption: 'Prepared-statement directory filtering patients by name, phone, gender, blood group, age range, and allergy status.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-11-25_073708_648d2a0f.png',
          label: 'Patient Details View',
          caption: 'Unified patient workspace combining demographics, emergency contact, allergies, visits, lab results, print summary, and soft deactivation.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-11-25_073725_e1b051ca.png',
          label: 'Visit Entry Form',
          caption: 'Consultation entry form inside the Patient tab logging attending doctor, visit date, symptoms, diagnosis, and treatment notes.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-11-25_073851_6bd3fa0c.png',
          label: 'Lab Result Form',
          caption: 'Laboratory entry linked to the lab_tests catalogue with ordering doctor, numeric result value, test date, and normal-range remarks.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-11-25_073912_d27bafd7.png',
          label: 'Allergy Entry Form',
          caption: 'Allergy recording form inside the Patient context capturing allergen, reaction details, and severity level.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-11-25_073935_4c9d8019.png',
          label: 'Clinical Visit History',
          caption: 'Chronological consultation history backed by NULL-safe MySQL update triggers preserving prior versions and change reasons.',
        },
      ],
      files: [
        {
          filename: 'trg_visits_history.sql',
          language: 'SQL',
          code: `DELIMITER $$
CREATE TRIGGER trg_visits_history
BEFORE UPDATE ON visits FOR EACH ROW
BEGIN
  IF NOT (OLD.symptoms <=> NEW.symptoms)
     OR NOT (OLD.diagnosis <=> NEW.diagnosis)
     OR NOT (OLD.treatment_notes <=> NEW.treatment_notes) THEN
    INSERT INTO visits_history
      (visit_id, old_values, changed_by, change_reason)
    VALUES (
      OLD.visit_id,
      JSON_OBJECT(
        'symptoms', OLD.symptoms,
        'diagnosis', OLD.diagnosis,
        'treatment_notes', OLD.treatment_notes
      ),
      COALESCE(@app_user, USER()),
      @change_reason
    );
  END IF;
END$$
DELIMITER ;`,
        },
        {
          filename: 'set_change_reason.php',
          language: 'PHP',
          code: `<?php
// Supply editor identity and edit reason to MySQL session variables
// before running a prepared UPDATE so the BEFORE UPDATE trigger logs context.
$userStmt = $conn->prepare('SET @app_user = ?');
$userStmt->bind_param('s', $_SESSION['username']);
$userStmt->execute();
$userStmt->close();

$stmt = $conn->prepare('SET @change_reason = ?');
$stmt->bind_param('s', $reason);
$stmt->execute();
$stmt->close();
?>`,
        },
      ],
    },
  },
  {
    id: 'rocket-ship-survival',
    title: 'Rocket Ship — Point & Click Survival',
    subtitle: '2D meteor-dodging survival game built with Unity 6 and C#',
    discipline: 'games',
    disciplineLabel: 'Games',
    year: '2025',
    role: 'Game Designer & C# Programmer',
    client: 'Independent Game Build',
    featuredSpan: false,
    image: '/assets/aistudio/Screenshot_2026-08-16_120647_c53162ab.png',
    imageFit: 'contain',
    imageBg: '#13071a',
    summary:
      '2D point-and-click survival game built in Unity 6 and C# where players click to steer a rocket ship and evade escalating meteor waves. Playable directly in-browser via Unity WebGL.',
    challenge:
      'Make one-button mouse navigation feel nimble and rewarding enough to weave between dense, unpredictable meteor paths.',
    approach:
      'Implemented smooth click-to-steer trajectory physics in C#, progressive meteor spawn patterns, and crisp collision tuning inside Unity 6.',
    outcome:
      'Shipped as a playable Unity WebGL release on itch.io (DiskoDev) with crisp click-to-steer controls and escalating survival tension—play the full game directly right here on this page.',
    impactMetrics: [
      { value: 'Unity 6', label: 'WebGL Build' },
      { value: 'C#', label: 'Gameplay Scripts' },
      { value: 'Playable', label: 'Live on Site' },
    ],
    tools: ['Unity 6', 'C#', 'WebGL', '2D Physics'],
    links: [
      { label: 'Play on itch.io', url: 'https://diskodev.itch.io/rocket-ship', kind: 'primary' },
      { label: 'More by DiskoDev', url: 'https://diskodev.itch.io', kind: 'secondary' },
    ],
    gameDetails: {
      engine: 'Unity 6 + C# (WebGL)',
      platform: 'Playable In-Browser · Hosted via itch.io',
      playtime: 'Endless Survival · Official DiskoDev Release',
      demoType: 'rocketship',
      embedUrl: 'https://itch.io/embed-upload/18827172?color=16115e',
      embedWidth: 1080,
      embedHeight: 720,
      itchUrl: 'https://diskodev.itch.io/rocket-ship',
      screenshots: [
        {
          src: '/assets/aistudio/rocket_ship_screens/screen_3.png',
          caption: 'In-Game Survival — Navigating the cyan rocket through hexagonal meteor waves',
        },
        {
          src: '/assets/aistudio/rocket_ship_screens/screen_2.png',
          caption: 'Score & High Score Screen — Collectible green orbs with instant Restart loop',
        },
      ],
      controls: [
        'Click "Run game" below to launch the official Unity WebGL build directly in your browser',
        'Click anywhere in space to steer your Rocket Ship and evade incoming meteors',
      ],
      mechanics: [
        'Smooth point-and-click thrust steering with directional rotation',
        'Escalating meteor waves increase speed as survival time climbs',
        'Full Unity WebGL release playable inline or in expanded Theater View',
      ],
    },
  },
  {
    id: 'space-wars-shooter',
    title: 'Space Wars — 2D Space Shooter',
    subtitle: 'Desktop arcade space shooter built with Python and Tkinter',
    discipline: 'games',
    disciplineLabel: 'Games',
    year: '2025',
    role: 'Game Developer',
    client: 'Python GUI Game Project',
    featuredSpan: false,
    image: '/src/assets/images/project_game_solstice_1795836062273.jpg',
    summary:
      'Desktop 2D arcade space shooter built with Python and Tkinter featuring four-way ship movement, laser firing, and wave-based alien combat.',
    challenge:
      'Build smooth real-time 2D arcade movement, projectile collision checks, and enemy spawning using only Python’s standard Tkinter canvas without external game frameworks.',
    approach:
      'Structured an object-oriented Tkinter game loop handling four-way keyboard controls, laser projectiles, bounding-box hit detection, and alien wave scoring.',
    outcome:
      'Delivered a fast, lightweight Python desktop game—test the interactive Space Wars laser-combat browser preview right inside the case study drawer.',
    impactMetrics: [
      { value: 'Python', label: 'Core Language' },
      { value: 'Tkinter', label: '2D GUI Canvas' },
      { value: '4-Way', label: 'Movement + Lasers' },
    ],
    tools: ['Python', 'Tkinter', 'OOP Game Loop', '2D Collision'],
    links: [
      { label: 'View Python Source', url: 'https://github.com/prajit53', kind: 'primary' },
      { label: 'Gameplay Architecture', url: 'https://itch.io', kind: 'secondary' },
    ],
    gameDetails: {
      engine: 'Python 3 + Tkinter Canvas GUI',
      platform: 'Desktop Python App + Interactive Web Preview',
      playtime: 'Arcade Score Attack · Alien Waves',
      demoType: 'spacewars',
      controls: [
        'Use Arrow keys / WASD (or move pointer) for 4-way movement',
        'Press Space or click to fire lasers and destroy incoming alien ships',
      ],
      mechanics: [
        'Four-way ship navigation across the full starfield arena',
        'Rapid laser firing with crisp hit detection against descending alien ships',
        'Score counter and escalating alien wave cadence',
      ],
    },
  },
  {
    id: 'static-magazine',
    title: 'STATIC — Dreamcore Special Edition',
    subtitle: '12-page editorial magazine exploring Dreamcore psychology, liminal spaces & pop culture',
    discipline: 'graphic',
    disciplineLabel: 'Graphic Design',
    year: '2026',
    role: 'Editorial & Graphic Designer',
    client: 'Editorial Publication Project',
    featuredSpan: false,
    image: '/assets/aistudio/static_magazine_cover.png',
    summary:
      '12-page (6-spread) print-ready editorial magazine exploring Dreamcore aesthetics, liminal spaces, A24’s Backrooms, pop culture, and nostalgic internet music.',
    challenge:
      'Capture the surreal, slightly uncanny stillness of Dreamcore and liminal spaces in print without sacrificing editorial legibility, pacing, or visual cohesion across six full double-page spreads.',
    approach:
      'Combined saturated sky-and-meadow surreal photography, glowing silhouette motifs, typewriter-inspired body columns, tall condensed display headlines, and bright archival yellow folios arranged into print-ready saddle-stitch spreads.',
    outcome:
      'Produced a complete 6-spread (12-page) print-ready magazine featuring an Editor’s Note, cognitive psychology & Windows XP spatial schema essays, a centerfold A24 Backrooms spotlight on Kane Parsons, pop culture features (Severance, Vivarium, Garry’s Mod, The Stanley Parable), and a Dreamcore music spread.',
    impactMetrics: [
      { value: '12 Pages', label: '6 Print Spreads' },
      { value: 'Issue 50', label: 'Dreamcore Edition' },
      { value: 'Print Ready', label: 'Saddle-Stitch PDF' },
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Editorial Layout', 'Typography'],
    links: [
      {
        label: 'Open Full Magazine PDF',
        url: '/assets/aistudio/static_magazine_1dfb625e.pdf',
        kind: 'primary',
      },
      {
        label: 'Download Magazine PDF',
        url: '/assets/aistudio/static_magazine_1dfb625e.pdf',
        kind: 'secondary',
        download: 'STATIC_Dreamcore_Magazine.pdf',
      },
    ],
    graphicDetails: {
      pdfUrl: '/assets/aistudio/static_magazine_1dfb625e.pdf',
      pdfDownloadName: 'STATIC_Dreamcore_Magazine.pdf',
      pages: [
        {
          src: '/assets/aistudio/static_pages/page_01.jpg',
          label: 'Cover Spread',
          caption: 'Front & Back Cover — Issue 50 Special Edition: The Psychology of Dreamcore',
        },
        {
          src: '/assets/aistudio/static_pages/page_02.jpg',
          label: 'Pages 2 & 11',
          caption: 'Editor’s Note ("Welcome back to where you’ve never been") & Dreamcore Music Collage',
        },
        {
          src: '/assets/aistudio/static_pages/page_03.jpg',
          label: 'Pages 10 & 3',
          caption: 'The Sonic Anatomy of a Half-Remembered Dream & Magazine Table of Contents',
        },
        {
          src: '/assets/aistudio/static_pages/page_04.jpg',
          label: 'Pages 4 & 9',
          caption: 'The Unfamiliar Feeling (Liminality) & Garry’s Mod / The Stanley Parable Feature',
        },
        {
          src: '/assets/aistudio/static_pages/page_05.jpg',
          label: 'Pages 8 & 5',
          caption: 'Severance & Vivarium in Pop Culture alongside Cognitive Psychology & Windows XP',
        },
        {
          src: '/assets/aistudio/static_pages/page_06.jpg',
          label: 'Pages 6 & 7',
          caption: 'Centerfold Spotlight: A24 Backrooms — A Film By Kane Parsons',
        },
      ],
      swatches: [
        { name: 'Cobalt Sky', hex: '#2C4A88' },
        { name: 'Dreamcore Hill', hex: '#7E9A54' },
        { name: 'Folio Yellow', hex: '#D8CF55' },
        { name: 'Liminal Haze', hex: '#A9AFB5' },
      ],
      typefaces: [
        {
          role: 'Masthead & Headlines',
          family: 'Condensed Display & Serif Masthead',
          sample: 'STATIC — DREAMCORE',
        },
        {
          role: 'Editorial Body Copy',
          family: 'Monospace Typewriter Regular',
          sample: 'ISSUE 50 · SPECIAL EDITION',
        },
      ],
      printSpecs: '6 Saddle-Stitch Spreads (12 Pages) · Editorial Layout, Collage & Typography',
    },
  },
  {
    id: 'math-genius-book',
    title: 'Math Genius — Children’s Learning Book',
    subtitle: 'Illustrated 8-page math workbook for ages 4+ teaching arithmetic through playful visuals',
    discipline: 'graphic',
    disciplineLabel: 'Graphic Design',
    year: '2025',
    role: 'Illustrator & Book Designer',
    client: 'Disko Publications',
    featuredSpan: false,
    image: '/assets/aistudio/math_genius_cover.png',
    summary:
      'Illustrated 8-page children’s workbook for ages 4+ teaching addition, subtraction, multiplication, and division through playful vector characters and visual counting exercises.',
    challenge:
      'Make foundational arithmetic approachable and engaging for early learners (ages 4+) without overwhelming pages with dense instructions or intimidating symbols.',
    approach:
      'Created a recurring cheerful character guide riding a giant pencil alongside crisp vector illustrations of familiar everyday objects—tennis balls, pencils, paper planes, and suns—framed inside soft sky-blue clouds and rounded high-contrast headings.',
    outcome:
      'Completed an 8-page illustrated workbook covering Cover, Contents, Addition, Subtraction, Multiplication, Division, hands-on Visual Exercises, and a Disko Publications back cover.',
    impactMetrics: [
      { value: '8 Pages', label: 'Full-Color Book' },
      { value: 'Age 4+', label: 'Early Learners' },
      { value: '4 Ops', label: '+ − × ÷ & Practice' },
    ],
    tools: ['Adobe Illustrator', 'Vector Illustration', 'Book Layout', 'Character Design'],
    links: [
      {
        label: 'Open Full Book PDF',
        url: '/assets/aistudio/MATH_GENIUS_40__1__1abecc60.pdf',
        kind: 'primary',
      },
      {
        label: 'Download Book PDF',
        url: '/assets/aistudio/MATH_GENIUS_40__1__1abecc60.pdf',
        kind: 'secondary',
        download: 'Math_Genius_Childrens_Book.pdf',
      },
    ],
    graphicDetails: {
      pdfUrl: '/assets/aistudio/MATH_GENIUS_40__1__1abecc60.pdf',
      pdfDownloadName: 'Math_Genius_Childrens_Book.pdf',
      pages: [
        {
          src: '/assets/aistudio/math_genius_pages/page_01.jpg',
          label: 'Page 1 · Cover',
          caption: 'Front Cover — Math Genius: Learn With Me! (Age 4+ · Disko Publications)',
        },
        {
          src: '/assets/aistudio/math_genius_pages/page_02.jpg',
          label: 'Page 2 · Contents',
          caption: 'Illustrated Table of Contents covering Addition, Subtraction, Multiplication, Division & Exercises',
        },
        {
          src: '/assets/aistudio/math_genius_pages/page_03.jpg',
          label: 'Page 3 · Addition',
          caption: 'Visual finger-counting lesson using tennis balls and pencils with an interactive prompt',
        },
        {
          src: '/assets/aistudio/math_genius_pages/page_04.jpg',
          label: 'Page 4 · Subtraction',
          caption: 'Step-by-step subtraction introduced through clear visual object groups',
        },
        {
          src: '/assets/aistudio/math_genius_pages/page_05.jpg',
          label: 'Page 5 · Multiplication',
          caption: 'Early multiplication concepts explained using friendly repeated visual sets',
        },
        {
          src: '/assets/aistudio/math_genius_pages/page_06.jpg',
          label: 'Page 6 · Division',
          caption: 'Simple visual sharing and grouping exercises introducing division',
        },
        {
          src: '/assets/aistudio/math_genius_pages/page_07.jpg',
          label: 'Page 7 · Exercises',
          caption: 'Mixed practice worksheet combining paper planes, pencils, tennis balls, and suns',
        },
        {
          src: '/assets/aistudio/math_genius_pages/page_08.jpg',
          label: 'Page 8 · Back Cover',
          caption: 'Disko Publications closing page with recurring character mascot',
        },
      ],
      swatches: [
        { name: 'Playful Sky', hex: '#64C7F2' },
        { name: 'Sunny Yellow', hex: '#F9D423' },
        { name: 'Symbol Orange', hex: '#F6A623' },
        { name: 'Clover Green', hex: '#76B82A' },
      ],
      typefaces: [
        {
          role: 'Chapter Headings',
          family: 'Layered Rounded Display',
          sample: 'MATH GENIUS · ADDITION',
        },
        {
          role: 'Guided Prompts',
          family: 'Friendly Handwritten Sans',
          sample: 'Learn with me! · Age: 4+',
        },
      ],
      printSpecs: '8 Illustrated Landscape Pages · Age 4+ Children’s Book · Custom Vector Art',
    },
  },
  {
    id: 'render-minecraft-sunset',
    title: 'Minecraft-Style Sunset Horizon',
    subtitle: 'Atmospheric 3D Minecraft-style sunset render',
    discipline: 'renders',
    disciplineLabel: '3D Renders',
    year: '2025',
    role: '3D Artist',
    client: 'Personal 3D Render',
    featuredSpan: false,
    image: '/assets/aistudio/Untitled_8e9145e0.png',
    summary:
      'Minimalist 3D Minecraft-style character silhouetted against a twilight-to-amber sunset sky with volumetric horizon haze.',
    challenge: '',
    approach: '',
    outcome: '',
    impactMetrics: [],
    tools: ['Blender', 'Cycles / Eevee', '3D Lighting', 'Minecraft-Style Modeling'],
    links: [
      {
        label: 'Download Full Render',
        url: '/assets/aistudio/Untitled_8e9145e0.png',
        kind: 'primary',
        download: 'Prajit_R_Minecraft_Style_Sunset_Horizon.png',
      },
    ],
    renderDetails: {
      software: 'Blender 3D',
      lighting: 'Twilight Volumetric Sun',
      style: 'Minecraft-Style Scene',
      resolution: '1920 × 1080',
      backdropIndex: 0,
      palette: [],
      highlights: [],
    },
  },
  {
    id: 'render-lowpoly-building',
    title: 'Isometric Low-Poly Building',
    subtitle: 'Sunlit low-poly architectural 3D diorama',
    discipline: 'renders',
    disciplineLabel: '3D Renders',
    year: '2025',
    role: '3D Artist',
    client: 'Personal 3D Render',
    featuredSpan: false,
    image: '/assets/aistudio/building_d465dc34.png',
    summary:
      'Isometric low-poly apartment diorama featuring beveled windows, brick accents, streetlamp, fence, and warm golden-hour shadows.',
    challenge: '',
    approach: '',
    outcome: '',
    impactMetrics: [],
    tools: ['Blender', 'Low-Poly Modeling', 'Isometric Camera', 'Sun Lighting'],
    links: [
      {
        label: 'Download Full Render',
        url: '/assets/aistudio/building_d465dc34.png',
        kind: 'primary',
        download: 'Prajit_R_Isometric_LowPoly_Building.png',
      },
    ],
    renderDetails: {
      software: 'Blender 3D',
      lighting: 'Golden-Hour Sun',
      style: 'Isometric Low-Poly',
      resolution: '1920 × 1080',
      backdropIndex: 1,
      palette: [],
      highlights: [],
    },
  },
  {
    id: 'render-prop-modeling',
    title: '3D Prop Modeling Study',
    subtitle: 'Blender terracotta clay study of 11 3D props',
    discipline: 'renders',
    disciplineLabel: '3D Renders',
    year: '2025',
    role: '3D Artist',
    client: 'Personal 3D Render',
    featuredSpan: false,
    image: '/assets/aistudio/ftw_f93a47ee.png',
    summary:
      'Studio clay render showcasing eleven stylized 3D props—including gears, hammer, cap, spoon, crate, dumbbell, and faceted primitives.',
    challenge: '',
    approach: '',
    outcome: '',
    impactMetrics: [],
    tools: ['Blender', 'Hard-Surface Modeling', 'Clay Shading', 'Studio Lighting'],
    links: [
      {
        label: 'Download Full Render',
        url: '/assets/aistudio/ftw_f93a47ee.png',
        kind: 'primary',
        download: 'Prajit_R_3D_Prop_Modeling_Study.png',
      },
    ],
    renderDetails: {
      software: 'Blender 3D',
      lighting: 'Soft Overhead Studio Light',
      style: 'Clay Prop Study',
      resolution: '1920 × 1080',
      backdropIndex: 2,
      palette: [],
      highlights: [],
    },
  },
];

export const RESUME_DATA = {
  summary:
    'Second-year B.E. Computer Science and Design student at Rajalakshmi Engineering College with a CGPA of 8.38/10 through Semester 2. Skilled in Python, C, C#, web technologies, databases, game design, 3D modeling, and digital design tools. Interested in software development and creative technology, and seeking an internship to apply technical skills while gaining practical industry experience.',
  education: [
    {
      degree: 'B.E. Computer Science and Design',
      institution: 'Rajalakshmi Engineering College',
      period: 'Second Year · CGPA: 8.38 / 10',
      notes: 'Through Semester 2 · Focus on Software Engineering, UI/UX & Game Design',
    },
    {
      degree: 'Class XII (CBSE)',
      institution: 'Asan Memorial Senior Secondary School',
      period: '76.8%',
      notes: 'Senior Secondary Education',
    },
    {
      degree: 'Class X (CBSE)',
      institution: 'Mahatma Gandhi Vidyalaya',
      period: '79.2%',
      notes: 'Secondary Education',
    },
  ] as EducationItem[],
  skillGroups: [
    {
      category: 'Programming & CS',
      items: ['Python', 'C', 'C#', 'Data Structures', 'Object-Oriented Programming', 'DBMS'],
    },
    {
      category: 'Game Design & 3D',
      items: ['Unity 6', 'Unreal Engine 5', 'Godot', 'Blender'],
    },
    {
      category: 'Web & Database',
      items: ['HTML', 'CSS', 'PHP', 'MySQL'],
    },
    {
      category: 'Design & Media',
      items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe Premiere Pro', 'DaVinci Resolve'],
    },
    {
      category: 'Soft Skills',
      items: ['Patience', 'Attention to detail', 'Openness to opinions', 'Communication skills', 'Adaptability'],
    },
  ],
  resumeProjects: [
    {
      title: 'Space Wars — A 2D Space Shooter Game',
      tech: 'Python, Tkinter',
      summary:
        'Desktop 2D space shooter built with a Tkinter graphical interface featuring four-way movement and laser-shooting mechanics to destroy alien ships.',
    },
    {
      title: 'Rocket Ship — A 2D Point and Click Survival Game',
      tech: 'Unity 6, C#',
      summary:
        '2D point-and-click survival game developed in Unity 6 and C# with responsive mouse-click movement and meteor-dodging mechanics.',
    },
    {
      title: 'Medisync — Patient Records Management System (Team of 2)',
      tech: 'MySQL, HTML, CSS, PHP',
      summary:
        'Web-based clinical records system enabling admins and doctors to search patient records, visits, allergies, and lab results with hashed-password login, RBAC, and MySQL audit triggers.',
    },
    {
      title: 'Reelio — Video Entertainment App UI/UX Design (Team of 2)',
      tech: 'Figma, Adobe Illustrator',
      summary:
        'Mobile video app prototype with Home, Video, Shorts, and Account screens, visible like/dislike counts, custom icons, and a customizable Stop screen with reel and time limits.',
    },
  ],
};
