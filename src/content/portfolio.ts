export type ProjectScreenshot = {
  src: string
  alt: string
  label: string
}

export type Project = {
  title: string
  icon: string
  summary: string
  details: string[]
  tags: string[]
  screenshots?: ProjectScreenshot[]
  previewCount?: number
  liveUrl?: string
  playUrl?: string
  sourceUrl?: string
  featured?: boolean
}

export const profile = {
  name: 'Abhiram Damodara',
  role: 'Student · Founder',
  image: 'https://github.com/thedamod.png?size=256',
}

export const siteDescription =
  'Abhiram Damodara is a student at the BITS Pilani Hyderabad campus, pursuing a dual degree course in MSc Economics, and a founder and full-stack engineer building Avenire.space, with early work in robotics, product engineering, and an inventor listing.'

export const patentWork = {
  title: 'Patent inventor listing',
  meta: 'AU2021105194A4',
  body:
    'I am listed as an inventor on AU2021105194A4. It was one of my first brushes with taking an idea beyond a prototype and into something formal enough to be documented. That thread still shows up in how I work now: build first, then keep making the system more rigorous.',
  href: 'https://patents.google.com/patent/AU2021105194A4/en',
}

export const heroCopy = {
  intro: 'I’m Abhiram, a full stack developer focused on building precise, high impact products.',
  body1: 'I enjoy working at the intersection of systems, UI, and intelligent tooling, where complex ideas become interactive and usable.',
  body2: 'I’m building Avenire, a knowledge workspace that keeps notes and sources together and prepares material for your next study session in the background.',
  liveLabel: 'Live at avenire.space',
  liveUrl: 'https://avenire.space',
}

export const socialLinks = [
  { label: 'Email', href: 'mailto:damodara.abhiram@gmail.com', value: 'damodara.abhiram@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/thedamod', value: 'GitHub' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhiram-damodara-699031426/', value: 'LinkedIn' },
]

export const skillGroups = {
  'Apps · Rivet': ['Desktop UI', 'Mobile UI', 'GitHub API'],
  'Search · Avenire': ['PDF indexing', 'Transcript search', 'Job scheduling'],
  'Editor tooling · CoTeX': ['Live cursors', 'Build caching', 'Source jumps'],
}

export const projects: Project[] = [
  {
    title: 'Avenire',
    featured: true,
    icon: '/projects/icons/avenire.svg',
    summary: 'A knowledge workspace for students and researchers. Keep notes, papers, and tabs in one searchable library, then come back to summaries, revision notes, or practice questions prepared in the background.',
    details: [
      'Save a lecture or PDF from what you already have open and find it later in your library.',
      'Ask a question and jump back to the source behind the answer.',
      'Queue a recap or a set of practice questions and pick it up when you come back.',
      'I’m building toward a shared canvas where you can work with others without locking your files into Avenire.',
    ],
    tags: ['AI', 'Learning', 'Interaction'],
    screenshots: [
      { src: '/projects/screenshots/avenire/shot-home.webp', alt: 'Avenire knowledge library with study material', label: 'Your learning library' },
      { src: '/projects/screenshots/avenire/shot-capture.webp', alt: 'Adding a source to Avenire for background processing', label: 'Capture a source' },
      { src: '/projects/screenshots/avenire/poster-ruth-cloud.webp', alt: 'Avenire preparing study material in the background', label: 'Background study prep' },
    ],
    liveUrl: 'https://avenire.space',
  },
  {
    title: 'CoTeX',
    icon: '/projects/icons/cotex.svg',
    summary: 'A collaborative LaTeX editor with cached builds, a PDF preview that jumps back to source, and compiler errors that take you straight to the line that broke.',
    details: [
      'Edit LaTeX files together with live cursors.',
      'Reuse build artifacts when inputs match and let Latexmk rebuild changed dependencies.',
      'Click in the PDF preview to find the matching source in the editor via SyncTeX.',
      'Select a compiler error to open the file and line it points to, including files pulled in with \\input.',
    ],
    tags: ['LaTeX', 'Yjs', 'Latexmk', 'SyncTeX'],
    screenshots: [
      { src: '/projects/screenshots/cotex/compiler-error.webp', alt: 'Full CoTeX workspace showing an undefined LaTeX command on line 4 of introduction.tex beside the last compiled PDF', label: 'Compiler error source and PDF preview' },
      { src: '/projects/screenshots/cotex/pdf-preview.webp', alt: 'CoTeX showing LaTeX source beside a compiled PDF of a demo research paper', label: 'Source and PDF preview' },
    ],
  },
  {
    title: 'Meridian',
    icon: '/projects/icons/meridian.svg',
    summary: 'A 2D puzzle-platformer about a courier crossing an abandoned hydroelectric facility. Swing around gravity anchors, grapple across gaps, and bring its machinery back to life.',
    details: [
      'Explore a connected spillway, machine hall, and observatory ridge, with return rails and unlockable shortcuts.',
      'Carry momentum out of an orbit or a grapple to reach the next ledge. Complete full turns around marked anchors to power gates.',
      'Find 15 optional shards and follow your progress on the in-game map.',
    ],
    tags: ['Godot', 'GDScript', 'Puzzle-platformer'],
    screenshots: [
      { src: '/projects/screenshots/meridian/title.webp', alt: 'Meridian’s opening menu beside a pixel-art courier holding a bird, with a misty waterwheel behind him', label: 'Opening menu' },
      { src: '/projects/screenshots/meridian/courier.webp', alt: 'Close-up of the courier standing at the edge of the spillway beneath a shaft of light', label: 'At the spillway’s edge' },
      { src: '/projects/screenshots/meridian/orbit.webp', alt: 'The courier orbiting a gravity anchor above the spillway', label: 'Gravity anchors' },
      { src: '/projects/screenshots/meridian/shaft.webp', alt: 'The courier crossing an industrial shaft lined with grapple pins', label: 'The air shaft' },
    ],
    playUrl: 'https://meridian.damod.space/',
  },
  {
    title: 'Chromium Tools',
    icon: '/projects/icons/tools.svg',
    summary:
      'A browser-based utility suite for file and text transforms. Each tool is focused so the workflow stays quick and easy to reach.',
    details: [
      'Image ↔ Base64 conversion for quick asset handling.',
      'Image to ICO output for app and favicon workflows.',
      'Markdown to PDF for document export.',
      'Image converter, compressor, and regex DSL tools.',
    ],
    tags: ['Browser', 'Utilities', 'Transforms'],
    screenshots: [
      { src: '/projects/screenshots/tools/image-compression.webp', alt: 'Chromium Tools image compression interface', label: 'Image compression workflow' },
    ],
    liveUrl: 'https://tools.damod.space',
  },
  {
    title: 'Ruth',
    icon: '/projects/icons/ruth.svg',
    summary: 'Mobile entry point to your home server — a daemon + Expo app for files, terminal, scripts, and services over a Tailscale link to your PC.',
    details: [
      'Expo mobile dashboard with live CPU, RAM, disk, and uptime stats plus sparklines.',
      'Browse, preview, upload, and manage files on your home machine from your phone.',
      'Real PTY terminal with multi-session support over a shared Zod-typed WebSocket contract.',
      'Run short-lived scripts and supervise long-running services with health checks and auto-restart.',
      'Connects over Tailscale Serve, tailnet IP, or LAN with token auth and pairing-URL onboarding.',
    ],
    tags: ['React Native', 'Expo', 'Tailscale', 'Home Server'],
    previewCount: 2,
    screenshots: [
      { src: '/projects/screenshots/ruth/home-dashboard.webp', alt: 'Ruth home dashboard with system stats', label: 'Home dashboard with live stats' },
      { src: '/projects/screenshots/ruth/files.webp', alt: 'Ruth file browser', label: 'File browser on your home machine' },
      { src: '/projects/screenshots/ruth/terminal.webp', alt: 'Ruth remote terminal session', label: 'Remote terminal session' },
      { src: '/projects/screenshots/ruth/scripts-lighting.webp', alt: 'Ruth script run with room lighting controls', label: 'Scripts with parameters and history' },
      { src: '/projects/screenshots/ruth/file-preview.webp', alt: 'Ruth file preview', label: 'File preview' },
    ],
    sourceUrl: 'https://github.com/thedamod/Ruth',
  },
  {
    title: 'Rivet',
    featured: true,
    icon: '/projects/icons/rivet.svg',
    summary: 'A focused GitHub client for desktop and mobile, bringing repositories, pull requests, issues, and profiles together in one app.',
    details: [
      'Browse repository READMEs, expand folders in place, and open files beside the tree.',
      'Review pull requests and changes without leaving the app.',
      'Explore GitHub issues and profiles across desktop and mobile.',
      'Built with Electron and React Native, with shared GitHub and theme packages.',
    ],
    tags: ['GitHub', 'Electron', 'React Native', 'TypeScript'],
    screenshots: [
      { src: '/projects/screenshots/rivet/desktop-arcaine.png', alt: 'Arcaine repository README in Rivet on desktop', label: 'Repository README on desktop' },
      { src: '/projects/screenshots/rivet/desktop-avenire-pr.png', alt: 'Avenire pull request in Rivet on desktop', label: 'Pull request on desktop' },
      { src: '/projects/screenshots/rivet/mobile-arcaine.png', alt: 'Arcaine repository README in Rivet on Android', label: 'Repository README on Android' },
      { src: '/projects/screenshots/rivet/mobile-avenire-pr.png', alt: 'Avenire pull request in Rivet on Android', label: 'Pull request on Android' },
    ],
    sourceUrl: 'https://github.com/thedamod/rivet',
  },
  {
    title: 'Postbox',
    icon: '/projects/icons/postbox.svg',
    summary: 'My own full-stack email client — a Next.js web app plus an Expo mobile app sharing one email engine, with Gmail OAuth and IMAP/SMTP sync.',
    details: [
      'Next.js web client plus Expo mobile app sharing one email engine.',
      'Gmail OAuth with IMAP/SMTP sync — threads, folders, compose, reply, forward, and attachments.',
      'Tagging engine with rules and auto-tag plus inbox search.',
      'Dark mobile UI with searchable inbox list and focused reading view.',
      'Monorepo with shared email-client and UI packages (pnpm + Turborepo).',
    ],
    tags: ['Email', 'React Native', 'Next.js', 'IMAP/SMTP'],
    previewCount: 2,
    screenshots: [
      { src: '/projects/screenshots/postbox/inbox.webp', alt: 'Postbox searchable inbox list', label: 'Searchable inbox list' },
      { src: '/projects/screenshots/postbox/reading-view.webp', alt: 'Postbox email reading view', label: 'Focused reading view' },
    ],
    sourceUrl: 'https://github.com/thedamod/postbox',
  },
  {
    title: 'Arcaine',
    icon: '/projects/icons/arcaine.svg',
    summary: 'A tool-using cryptanalysis agent that investigates ciphertexts, tests plausible transformations, and verifies candidate plaintexts instead of settling for a plausible guess.',
    details: [
      'Built as a Qwen3.5-4B LoRA fine-tune on agentic, multi-turn cryptanalysis traces.',
      'Pairs model reasoning with bounded Python analysis and a compact cryptography reference search tool.',
      'Uses deterministic probes for signatures such as alphabet shifts, transposition, hexadecimal, Base64, and single-byte XOR.',
      'Run 2 reached a training loss of 0.007 at 1,000 steps; the accompanying comparison contrasts the base and post-trained models on the same cipher-solving prompt.',
    ],
    tags: ['Qwen3.5', 'LoRA', 'Tool Use', 'Cryptanalysis'],
    screenshots: [
      { src: '/projects/screenshots/arcaine/base-vs-post-trained.webp', alt: 'Terminal comparison of the base and post-trained Arcaine models', label: 'Base vs. post-trained model' },
      { src: '/projects/screenshots/arcaine/run-2-metrics.webp', alt: 'Arcaine Run 2 training metrics', label: 'Run 2 training metrics' },
      { src: '/projects/screenshots/arcaine/training-loss.webp', alt: 'Arcaine training loss overview', label: 'Training loss overview' },
    ],
  },
]

export const homepageProjects: Project[] = projects.filter((project) => project.featured)
