<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Alex Rivera — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <style>
    /* ==============================
       CSS VARIABLES & RESET
    ============================== */
    :root {
      --evergreen: #19381f;
      --lemon: #eee82c;
      --yellow-green: #91cb3e;
      --jungle: #53a548;
      --sea: #4c934c;

      /* Dark theme (default) */
      --bg-primary: #0d1f10;
      --bg-secondary: #111f14;
      --bg-card: #162119;
      --bg-card-hover: #1c2d20;
      --text-primary: #f0f7f0;
      --text-secondary: #9bb89e;
      --text-muted: #5a7a5e;
      --border: rgba(83, 165, 72, 0.15);
      --border-bright: rgba(83, 165, 72, 0.4);
      --accent: var(--lemon);
      --accent2: var(--yellow-green);
      --glow: rgba(145, 203, 62, 0.15);
      --shadow: rgba(0, 0, 0, 0.5);
    }

    [data-theme="light"] {
      --bg-primary: #f5faf5;
      --bg-secondary: #eaf4ea;
      --bg-card: #ffffff;
      --bg-card-hover: #f0f9f0;
      --text-primary: #0d1f10;
      --text-secondary: #2e5c35;
      --text-muted: #5a8a60;
      --border: rgba(25, 56, 31, 0.12);
      --border-bright: rgba(25, 56, 31, 0.3);
      --glow: rgba(83, 165, 72, 0.08);
      --shadow: rgba(25, 56, 31, 0.12);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; font-size: 16px; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--bg-primary);
      color: var(--text-primary);
      line-height: 1.65;
      overflow-x: hidden;
      transition: background 0.4s ease, color 0.4s ease;
    }

    h1, h2, h3, h4 { font-family: 'Syne', sans-serif; line-height: 1.2; }

    a { text-decoration: none; color: inherit; }

    img { max-width: 100%; display: block; }

    /* ==============================
       SCROLLBAR
    ============================== */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg-secondary); }
    ::-webkit-scrollbar-thumb { background: var(--sea); border-radius: 3px; }

    /* ==============================
       NOISE TEXTURE OVERLAY
    ============================== */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 9999;
      opacity: 0.4;
    }

    /* ==============================
       UTILITY
    ============================== */
    .container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }

    .section { padding: 100px 0; }

    .section-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: var(--yellow-green);
      margin-bottom: 12px;
    }

    .section-title {
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 800;
      margin-bottom: 16px;
      color: var(--text-primary);
    }

    .section-title span { color: var(--lemon); }

    .section-subtitle {
      font-size: 1.05rem;
      color: var(--text-secondary);
      max-width: 560px;
      margin-bottom: 60px;
    }

    .tag {
      display: inline-flex;
      align-items: center;
      padding: 3px 12px;
      background: rgba(145, 203, 62, 0.1);
      border: 1px solid rgba(145, 203, 62, 0.25);
      border-radius: 100px;
      font-size: 12px;
      color: var(--yellow-green);
      font-weight: 500;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 28px;
      border-radius: 8px;
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.25s ease;
      border: none;
    }

    .btn-primary {
      background: var(--lemon);
      color: var(--evergreen);
    }
    .btn-primary:hover {
      background: var(--yellow-green);
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(238, 232, 44, 0.25);
    }

    .btn-outline {
      background: transparent;
      border: 1.5px solid var(--border-bright);
      color: var(--text-primary);
    }
    .btn-outline:hover {
      border-color: var(--lemon);
      color: var(--lemon);
      transform: translateY(-2px);
    }

    /* ==============================
       NAVBAR
    ============================== */
    #navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: 18px 0;
      transition: all 0.3s ease;
    }

    #navbar.scrolled {
      padding: 12px 0;
      background: rgba(13, 31, 16, 0.9);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
    }

    [data-theme="light"] #navbar.scrolled {
      background: rgba(245, 250, 245, 0.92);
    }

    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .nav-logo {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.4rem;
      color: var(--text-primary);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .nav-logo span {
      display: inline-block;
      width: 10px;
      height: 10px;
      background: var(--lemon);
      border-radius: 50%;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 36px;
      list-style: none;
    }

    .nav-links a {
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      letter-spacing: 0.5px;
      transition: color 0.2s;
      position: relative;
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: -3px;
      left: 0;
      width: 0;
      height: 1.5px;
      background: var(--lemon);
      transition: width 0.25s ease;
    }

    .nav-links a:hover { color: var(--text-primary); }
    .nav-links a:hover::after { width: 100%; }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .theme-toggle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--bg-card);
      border: 1px solid var(--border);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
      transition: all 0.2s;
      font-size: 15px;
    }
    .theme-toggle:hover { border-color: var(--lemon); color: var(--lemon); }

    .hamburger {
      display: none;
      flex-direction: column;
      gap: 5px;
      cursor: pointer;
      padding: 4px;
    }
    .hamburger span {
      display: block;
      width: 24px;
      height: 2px;
      background: var(--text-primary);
      border-radius: 2px;
      transition: all 0.3s ease;
    }

    /* Mobile nav */
    .mobile-nav {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 999;
      background: var(--bg-primary);
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 36px;
    }

    .mobile-nav.open { display: flex; }
    .mobile-nav a { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 700; color: var(--text-primary); }
    .mobile-nav a:hover { color: var(--lemon); }
    .mobile-nav-close {
      position: absolute;
      top: 24px;
      right: 24px;
      font-size: 24px;
      cursor: pointer;
      color: var(--text-secondary);
    }

    /* ==============================
       HERO
    ============================== */
    #hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 120px 0 80px;
      position: relative;
      overflow: hidden;
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .hero-blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.15;
    }

    .hero-blob-1 {
      width: 500px;
      height: 500px;
      background: var(--jungle);
      top: -100px;
      right: -100px;
      animation: blobFloat 8s ease-in-out infinite;
    }

    .hero-blob-2 {
      width: 300px;
      height: 300px;
      background: var(--lemon);
      bottom: 0;
      left: -50px;
      animation: blobFloat 10s ease-in-out infinite reverse;
    }

    @keyframes blobFloat {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(30px, -30px) scale(1.05); }
      66% { transform: translate(-20px, 20px) scale(0.97); }
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 16px;
      background: rgba(145, 203, 62, 0.1);
      border: 1px solid rgba(145, 203, 62, 0.3);
      border-radius: 100px;
      font-size: 13px;
      color: var(--yellow-green);
      margin-bottom: 24px;
      font-weight: 500;
    }

    .hero-badge i { font-size: 10px; animation: pulse 2s ease-in-out infinite; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

    .hero-name {
      font-size: clamp(2.8rem, 6vw, 4.8rem);
      font-weight: 800;
      line-height: 1.05;
      margin-bottom: 20px;
    }

    .hero-name .accent { color: var(--lemon); }

    #typing-text {
      font-size: clamp(1.1rem, 2vw, 1.4rem);
      color: var(--text-secondary);
      margin-bottom: 32px;
      min-height: 2em;
      font-weight: 300;
    }

    .typing-cursor {
      display: inline-block;
      width: 2px;
      height: 1em;
      background: var(--lemon);
      margin-left: 2px;
      vertical-align: text-bottom;
      animation: blink 0.9s step-end infinite;
    }

    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

    .hero-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .hero-stats {
      display: flex;
      gap: 32px;
      margin-top: 48px;
      padding-top: 32px;
      border-top: 1px solid var(--border);
    }

    .stat-item {}
    .stat-num {
      font-family: 'Syne', sans-serif;
      font-size: 2rem;
      font-weight: 800;
      color: var(--lemon);
    }
    .stat-label { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

    .hero-visual {
      display: flex;
      justify-content: center;
      position: relative;
    }

    .avatar-ring {
      width: 320px;
      height: 320px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--jungle), var(--lemon));
      padding: 4px;
      position: relative;
    }

    .avatar-inner {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: var(--bg-card);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .avatar-inner img { width: 100%; height: 100%; object-fit: cover; }

    .avatar-badge {
      position: absolute;
      bottom: 20px;
      right: -10px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 16px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 500;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 24px var(--shadow);
      white-space: nowrap;
    }

    .avatar-badge i { color: var(--yellow-green); }

    .orbit-dot {
      position: absolute;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--lemon);
    }

    .orbit-dot-1 {
      top: 30px;
      left: -5px;
      animation: orbitFloat 4s ease-in-out infinite;
    }

    .orbit-dot-2 {
      top: 50%;
      right: -15px;
      background: var(--yellow-green);
      width: 8px;
      height: 8px;
      animation: orbitFloat 5s ease-in-out infinite 1s;
    }

    @keyframes orbitFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-12px); }
    }

    /* ==============================
       ABOUT
    ============================== */
    #about { background: var(--bg-secondary); }

    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1.4fr;
      gap: 80px;
      align-items: center;
    }

    .about-img-wrap {
      position: relative;
    }

    .about-img-card {
      border-radius: 24px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      padding: 40px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .about-highlight {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      padding: 16px;
      background: var(--glow);
      border-radius: 12px;
      border: 1px solid var(--border);
    }

    .about-highlight-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(238, 232, 44, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      flex-shrink: 0;
    }

    .about-highlight-text { font-size: 13px; color: var(--text-secondary); line-height: 1.5; }
    .about-highlight-text strong { color: var(--text-primary); font-weight: 600; display: block; margin-bottom: 2px; }

    .about-text p { color: var(--text-secondary); margin-bottom: 20px; font-size: 1.02rem; }

    .about-links {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 24px;
    }

    .social-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 13px;
      color: var(--text-secondary);
      transition: all 0.2s;
    }
    .social-link:hover {
      border-color: var(--lemon);
      color: var(--lemon);
      transform: translateY(-2px);
    }

    /* ==============================
       SKILLS
    ============================== */
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }

    .skill-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 20px;
      transition: all 0.3s ease;
    }
    .skill-card:hover {
      border-color: var(--border-bright);
      background: var(--bg-card-hover);
      transform: translateY(-3px);
      box-shadow: 0 12px 30px var(--shadow);
    }

    .skill-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 14px;
    }

    .skill-icon {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: rgba(83, 165, 72, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      color: var(--yellow-green);
    }

    .skill-name { font-size: 14px; font-weight: 600; color: var(--text-primary); }
    .skill-category { font-size: 11px; color: var(--text-muted); }

    .skill-bar-bg {
      height: 5px;
      background: var(--border);
      border-radius: 10px;
      overflow: hidden;
      margin-bottom: 6px;
    }

    .skill-bar-fill {
      height: 100%;
      border-radius: 10px;
      background: linear-gradient(90deg, var(--sea), var(--lemon));
      width: 0;
      transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .skill-pct { font-size: 12px; color: var(--text-muted); text-align: right; }

    /* ==============================
       PROJECTS
    ============================== */
    #projects { background: var(--bg-secondary); }

    .projects-filter {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 40px;
    }

    .filter-btn {
      padding: 8px 20px;
      border-radius: 100px;
      background: transparent;
      border: 1px solid var(--border);
      color: var(--text-secondary);
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s;
      font-family: 'DM Sans', sans-serif;
    }

    .filter-btn:hover, .filter-btn.active {
      background: var(--lemon);
      border-color: var(--lemon);
      color: var(--evergreen);
      font-weight: 600;
    }

    .projects-search {
      position: relative;
      margin-bottom: 16px;
    }

    .projects-search input {
      width: 300px;
      padding: 10px 16px 10px 40px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 10px;
      color: var(--text-primary);
      font-size: 14px;
      font-family: 'DM Sans', sans-serif;
      transition: border-color 0.2s;
    }

    .projects-search input:focus { outline: none; border-color: var(--border-bright); }
    .projects-search input::placeholder { color: var(--text-muted); }

    .projects-search i {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      font-size: 13px;
    }

    .projects-controls {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 40px;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 24px;
    }

    .project-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 28px;
      transition: all 0.3s ease;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 14px;
      position: relative;
      overflow: hidden;
    }

    .project-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, var(--glow), transparent);
      opacity: 0;
      transition: opacity 0.3s;
    }

    .project-card:hover {
      border-color: var(--border-bright);
      transform: translateY(-5px);
      box-shadow: 0 20px 48px var(--shadow);
    }

    .project-card:hover::before { opacity: 1; }

    .project-card.featured {
      grid-column: span 1;
      border-color: rgba(238, 232, 44, 0.2);
    }

    .project-emoji {
      font-size: 2.5rem;
      margin-bottom: 4px;
    }

    .project-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .project-title {
      font-family: 'Syne', sans-serif;
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .featured-badge {
      padding: 3px 10px;
      background: rgba(238, 232, 44, 0.12);
      border: 1px solid rgba(238, 232, 44, 0.3);
      border-radius: 100px;
      font-size: 11px;
      color: var(--lemon);
      font-weight: 600;
      white-space: nowrap;
    }

    .project-desc { font-size: 14px; color: var(--text-secondary); line-height: 1.6; flex: 1; }

    .project-tech { display: flex; flex-wrap: wrap; gap: 6px; }
    .tech-tag {
      padding: 3px 10px;
      background: rgba(83, 165, 72, 0.1);
      border: 1px solid rgba(83, 165, 72, 0.2);
      border-radius: 100px;
      font-size: 11px;
      color: var(--yellow-green);
    }

    .project-links { display: flex; gap: 10px; }
    .proj-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      color: var(--text-secondary);
      padding: 6px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      transition: all 0.2s;
    }
    .proj-link:hover { border-color: var(--lemon); color: var(--lemon); }
    .proj-link i { font-size: 12px; }

    /* ==============================
       EDUCATION TIMELINE
    ============================== */
    .timeline {
      position: relative;
      padding-left: 32px;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 0;
      top: 8px;
      bottom: 0;
      width: 2px;
      background: linear-gradient(to bottom, var(--jungle), transparent);
    }

    .timeline-item {
      position: relative;
      margin-bottom: 48px;
      opacity: 0;
      transform: translateX(-20px);
      transition: all 0.5s ease;
    }

    .timeline-item.visible { opacity: 1; transform: translateX(0); }

    .timeline-dot {
      position: absolute;
      left: -40px;
      top: 8px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--lemon);
      border: 3px solid var(--bg-primary);
      box-shadow: 0 0 12px rgba(238, 232, 44, 0.4);
    }

    .timeline-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px 28px;
      transition: all 0.3s;
    }
    .timeline-card:hover { border-color: var(--border-bright); transform: translateX(6px); }

    .timeline-period {
      font-size: 12px;
      color: var(--yellow-green);
      font-weight: 600;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }

    .timeline-degree {
      font-family: 'Syne', sans-serif;
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 4px;
    }

    .timeline-school {
      font-size: 14px;
      color: var(--sea);
      font-weight: 500;
      margin-bottom: 10px;
    }

    .timeline-desc { font-size: 14px; color: var(--text-secondary); }

    .timeline-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 12px;
    }

    /* ==============================
       ACHIEVEMENTS
    ============================== */
    #achievements { background: var(--bg-secondary); }

    .achievements-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .achievement-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
      display: flex;
      gap: 16px;
      align-items: flex-start;
      transition: all 0.3s;
    }
    .achievement-card:hover {
      border-color: var(--border-bright);
      transform: translateY(-3px);
      box-shadow: 0 10px 24px var(--shadow);
    }

    .achievement-icon { font-size: 2rem; flex-shrink: 0; }

    .achievement-year {
      font-size: 11px;
      color: var(--lemon);
      font-weight: 700;
      letter-spacing: 1px;
      margin-bottom: 4px;
    }

    .achievement-title {
      font-family: 'Syne', sans-serif;
      font-size: 1rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 4px;
    }

    .achievement-org { font-size: 12px; color: var(--sea); font-weight: 500; margin-bottom: 8px; }
    .achievement-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.5; }

    /* ==============================
       CERTIFICATES
    ============================== */
    .certs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }

    .cert-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
      transition: all 0.3s;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .cert-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 16px 36px var(--shadow);
    }

    .cert-icon-wrap {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
    }

    .cert-title {
      font-family: 'Syne', sans-serif;
      font-size: 1rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .cert-issuer { font-size: 13px; color: var(--text-secondary); }
    .cert-year { font-size: 11px; color: var(--text-muted); }

    .cert-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--sea);
      font-weight: 500;
      margin-top: 4px;
      transition: color 0.2s;
    }
    .cert-link:hover { color: var(--lemon); }

    /* ==============================
       CONTACT
    ============================== */
    #contact { background: var(--bg-secondary); }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1.4fr;
      gap: 60px;
      align-items: start;
    }

    .contact-info {}

    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      padding: 16px 0;
      border-bottom: 1px solid var(--border);
    }

    .contact-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(83, 165, 72, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--yellow-green);
      font-size: 16px;
      flex-shrink: 0;
    }

    .contact-item-label { font-size: 12px; color: var(--text-muted); margin-bottom: 2px; }
    .contact-item-val { font-size: 14px; font-weight: 500; color: var(--text-primary); }

    .contact-socials { display: flex; gap: 12px; margin-top: 32px; }

    .contact-social-btn {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
      font-size: 18px;
      transition: all 0.2s;
    }
    .contact-social-btn:hover {
      border-color: var(--lemon);
      color: var(--lemon);
      transform: translateY(-3px);
    }

    /* Form */
    .contact-form { display: flex; flex-direction: column; gap: 16px; }

    .form-group { display: flex; flex-direction: column; gap: 6px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

    .form-label { font-size: 13px; font-weight: 500; color: var(--text-secondary); }

    .form-input, .form-textarea {
      padding: 12px 16px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 10px;
      color: var(--text-primary);
      font-size: 14px;
      font-family: 'DM Sans', sans-serif;
      transition: border-color 0.2s, box-shadow 0.2s;
      resize: none;
      width: 100%;
    }

    .form-input:focus, .form-textarea:focus {
      outline: none;
      border-color: var(--sea);
      box-shadow: 0 0 0 3px rgba(76, 147, 76, 0.15);
    }

    .form-input::placeholder, .form-textarea::placeholder { color: var(--text-muted); }

    .form-textarea { height: 140px; }

    .form-submit { align-self: flex-start; }

    .form-success {
      display: none;
      padding: 14px 20px;
      background: rgba(83, 165, 72, 0.1);
      border: 1px solid rgba(83, 165, 72, 0.3);
      border-radius: 10px;
      color: var(--yellow-green);
      font-size: 14px;
      font-weight: 500;
      align-items: center;
      gap: 10px;
    }

    /* ==============================
       FOOTER
    ============================== */
    footer {
      padding: 40px 0;
      border-top: 1px solid var(--border);
      text-align: center;
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }

    .footer-copy { font-size: 13px; color: var(--text-muted); }
    .footer-copy span { color: var(--yellow-green); }

    .back-to-top {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: color 0.2s;
    }
    .back-to-top:hover { color: var(--lemon); }

    /* ==============================
       SCROLL ANIMATIONS
    ============================== */
    .reveal {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* ==============================
       RESPONSIVE
    ============================== */
    @media (max-width: 900px) {
      .hero-grid { grid-template-columns: 1fr; text-align: center; }
      .hero-visual { order: -1; }
      .hero-actions { justify-content: center; }
      .hero-stats { justify-content: center; }
      .about-grid { grid-template-columns: 1fr; }
      .contact-grid { grid-template-columns: 1fr; }
      .nav-links { display: none; }
      .hamburger { display: flex; }
      .avatar-ring { width: 240px; height: 240px; }
      .form-row { grid-template-columns: 1fr; }
    }

    @media (max-width: 600px) {
      .section { padding: 70px 0; }
      .projects-grid { grid-template-columns: 1fr; }
      .skills-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

  <!-- ===== MOBILE NAV ===== -->
  <nav class="mobile-nav" id="mobileNav">
    <i class="fas fa-times mobile-nav-close" id="mobileClose"></i>
    <a href="#hero" onclick="closeMobile()">Home</a>
    <a href="#about" onclick="closeMobile()">About</a>
    <a href="#skills" onclick="closeMobile()">Skills</a>
    <a href="#projects" onclick="closeMobile()">Projects</a>
    <a href="#education" onclick="closeMobile()">Education</a>
    <a href="#achievements" onclick="closeMobile()">Achievements</a>
    <a href="#certificates" onclick="closeMobile()">Certificates</a>
    <a href="#contact" onclick="closeMobile()">Contact</a>
  </nav>

  <!-- ===== NAVBAR ===== -->
  <header id="navbar">
    <div class="container">
      <div class="nav-inner">
        <a href="#hero" class="nav-logo">
          <span></span>Alex Rivera
        </a>
        <ul class="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#certificates">Certificates</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div class="nav-actions">
          <button class="theme-toggle" id="themeToggle" title="Toggle theme">
            <i class="fas fa-sun"></i>
          </button>
          <a href="#" class="btn btn-primary" style="padding:9px 20px;font-size:13px" download>
            <i class="fas fa-download"></i> Resume
          </a>
          <div class="hamburger" id="hamburger">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- ===== HERO ===== -->
  <section id="hero">
    <div class="hero-bg">
      <div class="hero-blob hero-blob-1"></div>
      <div class="hero-blob hero-blob-2"></div>
    </div>
    <div class="container">
      <div class="hero-grid">
        <div class="hero-content">
          <div class="hero-badge">
            <i class="fas fa-circle" style="color:var(--lemon)"></i>
            Available for opportunities
          </div>
          <h1 class="hero-name">
            Hi, I'm <span class="accent">Alex</span><br>Rivera
          </h1>
          <p id="typing-text"><span id="typed"></span><span class="typing-cursor"></span></p>
          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">
              <i class="fas fa-rocket"></i> View My Work
            </a>
            <a href="#contact" class="btn btn-outline">
              <i class="fas fa-envelope"></i> Get In Touch
            </a>
          </div>
          <div class="hero-stats">
            <div class="stat-item">
              <div class="stat-num">4+</div>
              <div class="stat-label">Years Experience</div>
            </div>
            <div class="stat-item">
              <div class="stat-num">30+</div>
              <div class="stat-label">Projects Built</div>
            </div>
            <div class="stat-item">
              <div class="stat-num">2k+</div>
              <div class="stat-label">GitHub Stars</div>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="avatar-ring">
            <div class="avatar-inner">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=4c934c&backgroundType=gradientLinear" alt="Alex Rivera" />
            </div>
            <div class="orbit-dot orbit-dot-1"></div>
            <div class="orbit-dot orbit-dot-2"></div>
          </div>
          <div class="avatar-badge">
            <i class="fas fa-code"></i>
            Full Stack Developer
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== ABOUT ===== -->
  <section id="about" class="section">
    <div class="container">
      <div class="about-grid">
        <div class="about-img-wrap reveal">
          <div class="about-img-card">
            <div class="about-highlight">
              <div class="about-highlight-icon">🎯</div>
              <div class="about-highlight-text">
                <strong>Mission-Driven</strong>
                Building tools that make developers' lives easier and users' experiences delightful.
              </div>
            </div>
            <div class="about-highlight">
              <div class="about-highlight-icon">🌱</div>
              <div class="about-highlight-text">
                <strong>Always Learning</strong>
                Exploring AI/ML, WebAssembly, and edge computing in my spare time.
              </div>
            </div>
            <div class="about-highlight">
              <div class="about-highlight-icon">🤝</div>
              <div class="about-highlight-text">
                <strong>Open Source</strong>
                Active contributor with 2,000+ GitHub stars across personal projects.
              </div>
            </div>
            <div class="about-highlight">
              <div class="about-highlight-icon">☕</div>
              <div class="about-highlight-text">
                <strong>Beyond Code</strong>
                Hiking, specialty coffee, sci-fi novels, and mentoring junior devs.
              </div>
            </div>
          </div>
        </div>
        <div class="about-text reveal">
          <p class="section-label">About Me</p>
          <h2 class="section-title">Crafting Digital <span>Experiences</span></h2>
          <p>I'm a passionate full-stack developer with 4+ years of experience building digital products that merge technical excellence with thoughtful design. I thrive at the intersection of code and creativity.</p>
          <p>My journey started with a curiosity for how things work under the hood — from the DOM to database queries. Today I architect scalable systems, lead engineering teams, and obsess over the details that make products feel effortless.</p>
          <p>I believe the best software is invisible — it just works, beautifully. That philosophy guides every line of code I write.</p>
          <div class="about-links">
            <a href="https://github.com/alexrivera" class="social-link" target="_blank">
              <i class="fab fa-github"></i> GitHub
            </a>
            <a href="https://linkedin.com/in/alexrivera" class="social-link" target="_blank">
              <i class="fab fa-linkedin"></i> LinkedIn
            </a>
            <a href="https://twitter.com/alexrivera" class="social-link" target="_blank">
              <i class="fab fa-twitter"></i> Twitter
            </a>
            <a href="#" class="btn btn-primary" download>
              <i class="fas fa-file-pdf"></i> Download CV
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== SKILLS ===== -->
  <section id="skills" class="section">
    <div class="container">
      <p class="section-label reveal">Technical Arsenal</p>
      <h2 class="section-title reveal">Skills & <span>Technologies</span></h2>
      <p class="section-subtitle reveal">A curated set of tools and technologies I use to bring ideas to life.</p>
      <div class="skills-grid" id="skillsGrid"></div>
    </div>
  </section>

  <!-- ===== PROJECTS ===== -->
  <section id="projects" class="section">
    <div class="container">
      <p class="section-label reveal">My Work</p>
      <h2 class="section-title reveal">Featured <span>Projects</span></h2>
      <p class="section-subtitle reveal">A selection of things I've built — from side projects to production systems.</p>

      <div class="projects-controls reveal">
        <div class="projects-search">
          <i class="fas fa-search"></i>
          <input type="text" id="projectSearch" placeholder="Search projects..." oninput="filterProjects()" />
        </div>
        <div class="projects-filter" id="projectFilter"></div>
      </div>

      <div class="projects-grid" id="projectsGrid"></div>
    </div>
  </section>

  <!-- ===== EDUCATION ===== -->
  <section id="education" class="section">
    <div class="container">
      <p class="section-label reveal">Academic Path</p>
      <h2 class="section-title reveal">Education & <span>Training</span></h2>
      <p class="section-subtitle reveal">The foundations that shaped my technical thinking and problem-solving approach.</p>
      <div class="timeline" id="eduTimeline"></div>
    </div>
  </section>

  <!-- ===== ACHIEVEMENTS ===== -->
  <section id="achievements" class="section">
    <div class="container">
      <p class="section-label reveal">Recognition</p>
      <h2 class="section-title reveal">Achievements & <span>Awards</span></h2>
      <p class="section-subtitle reveal">Milestones that mark the journey — from hackathon wins to community recognition.</p>
      <div class="achievements-grid" id="achievementsGrid"></div>
    </div>
  </section>

  <!-- ===== CERTIFICATES ===== -->
  <section id="certificates" class="section">
    <div class="container">
      <p class="section-label reveal">Verified Skills</p>
      <h2 class="section-title reveal">Certificates & <span>Credentials</span></h2>
      <p class="section-subtitle reveal">Industry-recognized certifications that validate my expertise.</p>
      <div class="certs-grid" id="certsGrid"></div>
    </div>
  </section>

  <!-- ===== CONTACT ===== -->
  <section id="contact" class="section">
    <div class="container">
      <p class="section-label reveal">Let's Talk</p>
      <h2 class="section-title reveal">Get In <span>Touch</span></h2>
      <p class="section-subtitle reveal">Have a project in mind, a role to fill, or just want to say hello? I'd love to hear from you.</p>
      <div class="contact-grid">
        <div class="contact-info reveal">
          <div class="contact-item">
            <div class="contact-icon"><i class="fas fa-envelope"></i></div>
            <div>
              <div class="contact-item-label">Email</div>
              <div class="contact-item-val">alex.rivera@email.com</div>
            </div>
          </div>
          <div class="contact-item">
            <div class="contact-icon"><i class="fas fa-phone"></i></div>
            <div>
              <div class="contact-item-label">Phone</div>
              <div class="contact-item-val">+1 (555) 123-4567</div>
            </div>
          </div>
          <div class="contact-item">
            <div class="contact-icon"><i class="fas fa-map-marker-alt"></i></div>
            <div>
              <div class="contact-item-label">Location</div>
              <div class="contact-item-val">San Francisco, CA</div>
            </div>
          </div>
          <div class="contact-socials">
            <a href="https://github.com/alexrivera" class="contact-social-btn" target="_blank" title="GitHub">
              <i class="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com/in/alexrivera" class="contact-social-btn" target="_blank" title="LinkedIn">
              <i class="fab fa-linkedin-in"></i>
            </a>
            <a href="https://twitter.com/alexrivera" class="contact-social-btn" target="_blank" title="Twitter">
              <i class="fab fa-twitter"></i>
            </a>
            <a href="mailto:alex.rivera@email.com" class="contact-social-btn" title="Email">
              <i class="fas fa-envelope"></i>
            </a>
          </div>
        </div>
        <div class="reveal">
          <form class="contact-form" onsubmit="handleSubmit(event)">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">First Name</label>
                <input class="form-input" type="text" placeholder="Jane" required />
              </div>
              <div class="form-group">
                <label class="form-label">Last Name</label>
                <input class="form-input" type="text" placeholder="Doe" required />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input class="form-input" type="email" placeholder="jane@example.com" required />
            </div>
            <div class="form-group">
              <label class="form-label">Subject</label>
              <input class="form-input" type="text" placeholder="Let's build something together..." />
            </div>
            <div class="form-group">
              <label class="form-label">Message</label>
              <textarea class="form-textarea" placeholder="Tell me about your project or opportunity..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary form-submit">
              <i class="fas fa-paper-plane"></i> Send Message
            </button>
            <div class="form-success" id="formSuccess">
              <i class="fas fa-check-circle"></i> Message sent! I'll get back to you within 24 hours.
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== FOOTER ===== -->
  <footer>
    <div class="container">
      <div class="footer-inner">
        <p class="footer-copy">
          © 2024 <span>Alex Rivera</span>. Built with 💚 and lots of coffee.
        </p>
        <span class="back-to-top" onclick="scrollToTop()">
          Back to top <i class="fas fa-arrow-up"></i>
        </span>
      </div>
    </div>
  </footer>

  <script>
    // ============================================================
    // DATA
    // ============================================================
    const skills = [
      { name: "React / Next.js", level: 92, category: "Frontend", icon: "fab fa-react" },
      { name: "JavaScript / TypeScript", level: 90, category: "Frontend", icon: "fab fa-js" },
      { name: "Node.js / Express", level: 85, category: "Backend", icon: "fab fa-node-js" },
      { name: "Python / Django", level: 80, category: "Backend", icon: "fab fa-python" },
      { name: "PostgreSQL / MongoDB", level: 78, category: "Database", icon: "fas fa-database" },
      { name: "Docker / Kubernetes", level: 72, category: "DevOps", icon: "fab fa-docker" },
      { name: "AWS / GCP", level: 70, category: "DevOps", icon: "fab fa-aws" },
      { name: "CSS / Tailwind / SASS", level: 88, category: "Frontend", icon: "fab fa-css3-alt" },
      { name: "GraphQL", level: 75, category: "Backend", icon: "fas fa-project-diagram" },
      { name: "Git / CI/CD", level: 85, category: "DevOps", icon: "fab fa-git-alt" },
    ];

    const projects = [
      { id: 1, title: "EcoTrack Dashboard", description: "A real-time environmental monitoring platform with interactive data visualizations, predictive analytics, and IoT sensor integration for smart cities.", tech: ["React", "D3.js", "Node.js", "PostgreSQL", "WebSockets"], category: "Full Stack", github: "https://github.com/alexrivera/ecotrack", demo: "https://ecotrack.demo.com", featured: true, image: "🌿" },
      { id: 2, title: "CollabSpace", description: "A real-time collaborative workspace app with live document editing, video conferencing integration, and AI-powered meeting summaries.", tech: ["Next.js", "WebRTC", "Socket.io", "MongoDB", "OpenAI API"], category: "Full Stack", github: "https://github.com/alexrivera/collabspace", demo: "https://collabspace.demo.com", featured: true, image: "🤝" },
      { id: 3, title: "NutriScan AI", description: "Mobile-first PWA that uses computer vision to analyze food nutrition facts, log meals, and provide personalized dietary insights.", tech: ["React", "TensorFlow.js", "Python", "FastAPI", "Redis"], category: "AI/ML", github: "https://github.com/alexrivera/nutriscan", demo: "https://nutriscan.demo.com", featured: false, image: "🥗" },
      { id: 4, title: "DevFlow CLI", description: "A powerful developer productivity CLI tool that automates git workflows, generates boilerplate code, and integrates with popular project management tools.", tech: ["Node.js", "TypeScript", "GitHub API", "Jira API"], category: "Tools", github: "https://github.com/alexrivera/devflow", demo: null, featured: false, image: "⚡" },
      { id: 5, title: "CryptoVault", description: "Secure cryptocurrency portfolio tracker with real-time market data, price alerts, DeFi yield tracking, and tax reporting features.", tech: ["Vue.js", "Python", "PostgreSQL", "CoinGecko API", "Docker"], category: "Finance", github: "https://github.com/alexrivera/cryptovault", demo: "https://cryptovault.demo.com", featured: false, image: "💎" },
      { id: 6, title: "StoryForge", description: "An AI-assisted creative writing platform with character development tools, plot generators, world-building features, and collaborative co-writing.", tech: ["React", "GPT-4", "Node.js", "MongoDB", "AWS S3"], category: "AI/ML", github: "https://github.com/alexrivera/storyforge", demo: "https://storyforge.demo.com", featured: false, image: "📖" },
    ];

    const education = [
      { degree: "Master of Science in Computer Science", school: "Stanford University", period: "2020 – 2022", description: "Specialization in Artificial Intelligence and Distributed Systems. Thesis on 'Efficient Transformer Architectures for Edge Devices'.", gpa: "3.9/4.0", icon: "🎓" },
      { degree: "Bachelor of Engineering in Software Engineering", school: "UC Berkeley", period: "2016 – 2020", description: "Dean's List all semesters. Led the university's ACM chapter. Completed senior project on real-time collaborative systems.", gpa: "3.85/4.0", icon: "🏛️" },
      { degree: "Full Stack Web Development Bootcamp", school: "App Academy", period: "2016", description: "Intensive 1000-hour program covering modern web development stack with 3% acceptance rate.", gpa: null, icon: "💻" },
    ];

    const achievements = [
      { title: "Google Summer of Code Contributor", org: "Google", year: "2022", description: "Selected among top 1,300 contributors globally to work on open-source ML tooling for TensorFlow.", icon: "🏆" },
      { title: "1st Place — HackMIT", org: "MIT", year: "2021", description: "Won first place among 300+ teams for building an accessible AI reading assistant for visually impaired users.", icon: "🥇" },
      { title: "AWS Community Builder", org: "Amazon Web Services", year: "2023", description: "Recognized as an AWS Community Builder for contributions to cloud computing education and open-source tools.", icon: "☁️" },
      { title: "Open Source: 2,000+ GitHub Stars", org: "GitHub", year: "2023", description: "Authored and maintained open-source libraries with 2,000+ collective GitHub stars across 5 repositories.", icon: "⭐" },
      { title: "Published Research Paper", org: "IEEE Conference", year: "2022", description: "Published research on 'Federated Learning for Privacy-Preserving Health Data Analysis' in IEEE ICML proceedings.", icon: "📄" },
    ];

    const certificates = [
      { title: "AWS Solutions Architect — Professional", issuer: "Amazon Web Services", year: "2023", credentialUrl: "#", color: "#FF9900", icon: "fab fa-aws" },
      { title: "Google Professional Cloud Developer", issuer: "Google Cloud", year: "2023", credentialUrl: "#", color: "#4285F4", icon: "fab fa-google" },
      { title: "Meta React Developer Certificate", issuer: "Meta / Coursera", year: "2022", credentialUrl: "#", color: "#0866FF", icon: "fab fa-react" },
      { title: "Certified Kubernetes Administrator", issuer: "CNCF", year: "2022", credentialUrl: "#", color: "#326CE5", icon: "fab fa-docker" },
      { title: "TensorFlow Developer Certificate", issuer: "Google / TensorFlow", year: "2021", credentialUrl: "#", color: "#FF6F00", icon: "fas fa-brain" },
      { title: "MongoDB Certified Developer", issuer: "MongoDB University", year: "2021", credentialUrl: "#", color: "#47A248", icon: "fas fa-database" },
    ];

    // ============================================================
    // THEME TOGGLE
    // ============================================================
    const html = document.documentElement;
    const themeBtn = document.getElementById('themeToggle');
    let isDark = true;

    themeBtn.addEventListener('click', () => {
      isDark = !isDark;
      html.setAttribute('data-theme', isDark ? 'dark' : 'light');
      themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });

    // ============================================================
    // NAVBAR SCROLL
    // ============================================================
    window.addEventListener('scroll', () => {
      document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
    });

    // ============================================================
    // MOBILE NAV
    // ============================================================
    document.getElementById('hamburger').addEventListener('click', () => {
      document.getElementById('mobileNav').classList.add('open');
    });
    document.getElementById('mobileClose').addEventListener('click', closeMobile);
    function closeMobile() { document.getElementById('mobileNav').classList.remove('open'); }

    // ============================================================
    // TYPING ANIMATION
    // ============================================================
    const phrases = [
      "Full Stack Developer",
      "UI/UX Enthusiast",
      "Open Source Contributor",
      "AI/ML Explorer",
      "Problem Solver",
    ];
    let phraseIdx = 0, charIdx = 0, deleting = false;

    function type() {
      const current = phrases[phraseIdx];
      const typed = document.getElementById('typed');
      if (!typed) return;

      if (!deleting) {
        typed.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(type, 1800);
          return;
        }
      } else {
        typed.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
        }
      }
      setTimeout(type, deleting ? 60 : 100);
    }

    type();

    // ============================================================
    // RENDER SKILLS
    // ============================================================
    function renderSkills() {
      const grid = document.getElementById('skillsGrid');
      grid.innerHTML = skills.map(s => `
        <div class="skill-card reveal">
          <div class="skill-header">
            <div class="skill-icon"><i class="${s.icon}"></i></div>
            <div>
              <div class="skill-name">${s.name}</div>
              <div class="skill-category">${s.category}</div>
            </div>
          </div>
          <div class="skill-bar-bg">
            <div class="skill-bar-fill" data-level="${s.level}" style="width:0"></div>
          </div>
          <div class="skill-pct">${s.level}%</div>
        </div>
      `).join('');
    }

    // ============================================================
    // RENDER PROJECTS
    // ============================================================
    let activeFilter = 'All';
    let searchQuery = '';

    function renderProjects() {
      // Build filter buttons
      const categories = ['All', ...new Set(projects.map(p => p.category))];
      const filterEl = document.getElementById('projectFilter');
      filterEl.innerHTML = categories.map(c => `
        <button class="filter-btn ${c === activeFilter ? 'active' : ''}" onclick="setFilter('${c}')">${c}</button>
      `).join('');

      // Filter logic
      const filtered = projects.filter(p => {
        const matchCat = activeFilter === 'All' || p.category === activeFilter;
        const q = searchQuery.toLowerCase();
        const matchSearch = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tech.some(t => t.toLowerCase().includes(q));
        return matchCat && matchSearch;
      });

      const grid = document.getElementById('projectsGrid');
      if (filtered.length === 0) {
        grid.innerHTML = `<div style="color:var(--text-muted);font-size:14px;padding:20px 0;">No projects match your search.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(p => `
        <div class="project-card ${p.featured ? 'featured' : ''} reveal">
          <div class="project-emoji">${p.image}</div>
          <div class="project-header">
            <div class="project-title">${p.title}</div>
            ${p.featured ? '<span class="featured-badge">Featured</span>' : ''}
          </div>
          <div class="project-desc">${p.description}</div>
          <div class="project-tech">
            ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${p.github}" class="proj-link" target="_blank">
              <i class="fab fa-github"></i> Code
            </a>
            ${p.demo ? `<a href="${p.demo}" class="proj-link" target="_blank"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
          </div>
        </div>
      `).join('');

      // Re-observe
      observeReveal();
    }

    function setFilter(cat) {
      activeFilter = cat;
      renderProjects();
    }

    function filterProjects() {
      searchQuery = document.getElementById('projectSearch').value;
      renderProjects();
    }

    // ============================================================
    // RENDER EDUCATION TIMELINE
    // ============================================================
    function renderEducation() {
      const tl = document.getElementById('eduTimeline');
      tl.innerHTML = education.map(e => `
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-card">
            <div class="timeline-period">${e.period}</div>
            <div class="timeline-degree">${e.icon} ${e.degree}</div>
            <div class="timeline-school">${e.school}</div>
            <div class="timeline-desc">${e.description}</div>
            ${e.gpa ? `<div class="timeline-meta"><span class="tag">GPA: ${e.gpa}</span></div>` : ''}
          </div>
        </div>
      `).join('');
    }

    // ============================================================
    // RENDER ACHIEVEMENTS
    // ============================================================
    function renderAchievements() {
      const grid = document.getElementById('achievementsGrid');
      grid.innerHTML = achievements.map(a => `
        <div class="achievement-card reveal">
          <div class="achievement-icon">${a.icon}</div>
          <div>
            <div class="achievement-year">${a.year}</div>
            <div class="achievement-title">${a.title}</div>
            <div class="achievement-org">${a.org}</div>
            <div class="achievement-desc">${a.description}</div>
          </div>
        </div>
      `).join('');
    }

    // ============================================================
    // RENDER CERTIFICATES
    // ============================================================
    function renderCerts() {
      const grid = document.getElementById('certsGrid');
      grid.innerHTML = certificates.map(c => `
        <div class="cert-card reveal" style="border-top: 3px solid ${c.color}20; hover-border-color: ${c.color}">
          <div class="cert-icon-wrap" style="background:${c.color}18">
            <i class="${c.icon}" style="color:${c.color}"></i>
          </div>
          <div class="cert-title">${c.title}</div>
          <div class="cert-issuer">${c.issuer}</div>
          <div class="cert-year">Issued ${c.year}</div>
          <a href="${c.credentialUrl}" class="cert-link" target="_blank">
            <i class="fas fa-external-link-alt"></i> View Credential
          </a>
        </div>
      `).join('');
    }

    // ============================================================
    // SCROLL REVEAL + SKILL BARS
    // ============================================================
    function observeReveal() {
      const els = document.querySelectorAll('.reveal, .timeline-item');
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            // Animate skill bars
            const bar = e.target.querySelector('.skill-bar-fill');
            if (bar) bar.style.width = bar.dataset.level + '%';
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12 });
      els.forEach(el => io.observe(el));
    }

    // ============================================================
    // CONTACT FORM
    // ============================================================
    function handleSubmit(e) {
      e.preventDefault();
      const btn = e.target.querySelector('.form-submit');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.style.display = 'none';
        const success = document.getElementById('formSuccess');
        success.style.display = 'flex';
        e.target.reset();
      }, 1500);
    }

    // ============================================================
    // BACK TO TOP
    // ============================================================
    function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

    // ============================================================
    // INIT
    // ============================================================
    renderSkills();
    renderProjects();
    renderEducation();
    renderAchievements();
    renderCerts();

    // Observe after a tick so DOM is ready
    setTimeout(observeReveal, 100);
  </script>
</body>
</html>
