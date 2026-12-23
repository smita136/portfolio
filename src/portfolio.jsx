import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f7fffe;
    --surface: #ffffff;
    --surface2: #e8faf8;
    --border: rgba(13,148,136,0.12);
    --accent: #0d9488;
    --accent2: #0e7490;
    --accent3: #f43f5e;
    --text: #0c1a18;
    --muted: #5f8a87;
    --mono: 'Space Mono', monospace;
    --sans: 'Syne', sans-serif;
  }

  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: var(--sans); overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

  .noise {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.02'/%3E%3C/svg%3E");
    opacity: 0.5;
  }
  .grid-bg {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image: linear-gradient(rgba(13,148,136,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,148,136,0.05) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    padding: 18px 40px;
    display: flex; align-items: center; justify-content: space-between;
    background: rgba(247,255,254,0.90); backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
  }
  .nav-logo { font-family: var(--mono); font-size: 18px; color: var(--accent); }
  .nav-logo span { color: var(--muted); }
  .nav-links { display: flex; gap: 32px; list-style: none; }
  .nav-links a { font-family: var(--mono); font-size: 13px; color: var(--muted); text-decoration: none; transition: color 0.2s; letter-spacing: 0.5px; }
  .nav-links a:hover { color: var(--accent); }
  .nav-cta { font-family: var(--mono); font-size: 13px; color: var(--bg); background: var(--accent); border: none; padding: 10px 22px; cursor: pointer; font-weight: 700; letter-spacing: 0.5px; transition: opacity 0.2s; }
  .nav-cta:hover { opacity: 0.85; }
  .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
  .hamburger span { display: block; width: 24px; height: 2px; background: var(--accent); }

  .hero { min-height: 100vh; display: flex; align-items: center; padding: 120px 40px 80px; position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; }
  .hero-content { max-width: 700px; }
  .hero-tag { font-family: var(--mono); font-size: 13px; color: var(--accent); letter-spacing: 2px; text-transform: uppercase; margin-bottom: 24px; display: flex; align-items: center; gap: 12px; }
  .hero-tag::before { content: ''; display: block; width: 40px; height: 1px; background: var(--accent); }
  .hero-name { font-size: clamp(52px, 8vw, 96px); font-weight: 800; line-height: 0.95; letter-spacing: -3px; margin-bottom: 8px; }
  .hero-name .line2 { color: var(--accent); display: block; }
  .hero-title { font-family: var(--mono); font-size: clamp(14px, 2vw, 17px); color: var(--muted); margin: 28px 0; line-height: 1.9; }
  .hero-title .hl { color: var(--accent2); }
  .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
  .btn-primary { font-family: var(--mono); font-size: 13px; font-weight: 700; color: var(--bg); background: var(--accent); border: none; padding: 14px 32px; cursor: pointer; letter-spacing: 1px; text-transform: uppercase; transition: transform 0.2s, box-shadow 0.2s; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(13,148,136,0.25); }
  .btn-outline { font-family: var(--mono); font-size: 13px; font-weight: 700; color: var(--accent); background: transparent; border: 1px solid var(--accent); padding: 14px 32px; cursor: pointer; letter-spacing: 1px; text-transform: uppercase; transition: background 0.2s; }
  .btn-outline:hover { background: rgba(13,148,136,0.07); }
  .hero-orb { position: absolute; right: -100px; top: 50%; transform: translateY(-50%); width: 600px; height: 600px; background: radial-gradient(circle at 40% 40%, rgba(13,148,136,0.10), rgba(14,116,144,0.06), transparent 70%); border-radius: 50%; pointer-events: none; animation: pulse 6s ease-in-out infinite; }
  @keyframes pulse { 0%,100%{transform:translateY(-50%) scale(1);opacity:1}50%{transform:translateY(-50%) scale(1.08);opacity:0.7} }
  .hero-stats { display: flex; gap: 48px; margin-top: 60px; flex-wrap: wrap; }
  .stat-num { font-size: 36px; font-weight: 800; color: var(--accent); line-height: 1; }
  .stat-label { font-family: var(--mono); font-size: 12px; color: var(--muted); margin-top: 6px; letter-spacing: 1px; }

  .section { padding: 100px 40px; max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }
  .section-label { font-family: var(--mono); font-size: 12px; color: var(--accent); letter-spacing: 3px; text-transform: uppercase; margin-bottom: 16px; display: flex; align-items: center; gap: 12px; }
  .section-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, var(--accent), rgba(13,148,136,0.1)); max-width: 200px; }
  .section-title { font-size: clamp(32px, 5vw, 52px); font-weight: 800; letter-spacing: -2px; margin-bottom: 60px; line-height: 1; }

  .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; }
  .skill-card { background: var(--surface); border: 1px solid var(--border); padding: 20px 16px; cursor: default; transition: border-color 0.2s, transform 0.2s; position: relative; overflow: hidden; }
  .skill-card::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(13,148,136,0.06), transparent); opacity: 0; transition: opacity 0.3s; }
  .skill-card:hover { border-color: var(--accent); transform: translateY(-3px); }
  .skill-card:hover::before { opacity: 1; }
  .skill-icon { font-size: 28px; margin-bottom: 10px; }
  .skill-name { font-family: var(--mono); font-size: 13px; font-weight: 700; }
  .skill-level { margin-top: 10px; height: 2px; background: var(--border); border-radius: 2px; }
  .skill-level-fill { height: 100%; background: var(--accent); border-radius: 2px; transition: width 1.2s ease; }

  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 24px; }
  .project-card { background: var(--surface); border: 1px solid var(--border); overflow: hidden; transition: border-color 0.3s, transform 0.3s; cursor: pointer; }
  .project-card:hover { border-color: var(--accent); transform: translateY(-6px); }
  .project-img { width: 100%; height: 200px; display: flex; align-items: center; justify-content: center; font-size: 64px; position: relative; overflow: hidden; }
  .project-body { padding: 28px; }
  .project-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
  .tag { font-family: var(--mono); font-size: 11px; color: var(--accent2); background: rgba(0,170,255,0.08); border: 1px solid rgba(0,170,255,0.2); padding: 4px 10px; letter-spacing: 0.5px; }
  .project-title { font-size: 22px; font-weight: 700; margin-bottom: 10px; letter-spacing: -0.5px; }
  .project-desc { font-family: var(--mono); font-size: 13px; color: var(--muted); line-height: 1.8; }
  .project-links { display: flex; gap: 16px; margin-top: 20px; }
  .project-link { font-family: var(--mono); font-size: 12px; color: var(--accent); text-decoration: none; letter-spacing: 0.5px; transition: opacity 0.2s; }
  .project-link:hover { opacity: 0.7; }

  .timeline { position: relative; }
  .timeline::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 1px; background: linear-gradient(180deg, var(--accent), rgba(13,148,136,0.1)); }
  .timeline-item { padding-left: 36px; padding-bottom: 56px; position: relative; }
  .timeline-dot { position: absolute; left: -6px; top: 6px; width: 13px; height: 13px; background: var(--accent); border: 3px solid var(--bg); border-radius: 50%; }  .timeline-date { font-family: var(--mono); font-size: 12px; color: var(--accent); letter-spacing: 1px; margin-bottom: 8px; }
  .timeline-role { font-size: 22px; font-weight: 700; letter-spacing: -0.5px; margin-bottom: 4px; }
  .timeline-company { font-family: var(--mono); font-size: 14px; color: var(--accent2); margin-bottom: 16px; }
  .timeline-desc { font-family: var(--mono); font-size: 13px; color: var(--muted); line-height: 1.9; }

  .contact-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
  .contact-info h3 { font-size: 20px; font-weight: 700; margin-bottom: 12px; }
  .contact-info p { font-family: var(--mono); font-size: 13px; color: var(--muted); line-height: 1.9; margin-bottom: 36px; }
  .contact-item { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
  .contact-item-icon { width: 44px; height: 44px; background: var(--surface2); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
  .contact-item-text { font-family: var(--mono); font-size: 13px; }
  .contact-item-label { color: var(--muted); font-size: 11px; letter-spacing: 1px; margin-bottom: 2px; }
  .contact-form { display: flex; flex-direction: column; gap: 16px; }
  .form-group { display: flex; flex-direction: column; gap: 8px; }
  .form-label { font-family: var(--mono); font-size: 12px; color: var(--muted); letter-spacing: 1px; }
  .form-input { background: var(--surface); border: 1px solid var(--border); color: var(--text); font-family: var(--mono); font-size: 14px; padding: 14px 16px; outline: none; transition: border-color 0.2s; }
  .form-input:focus { border-color: var(--accent); }
  .form-input::placeholder { color: var(--muted); }
  textarea.form-input { resize: vertical; min-height: 120px; }

  .footer { border-top: 1px solid var(--border); padding: 40px; display: flex; align-items: center; justify-content: space-between; position: relative; z-index: 1; flex-wrap: wrap; gap: 20px; }
  .footer-text { font-family: var(--mono); font-size: 13px; color: var(--muted); }
  .footer-socials { display: flex; gap: 16px; }
  .social-btn { width: 40px; height: 40px; background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 16px; text-decoration: none; transition: border-color 0.2s, background 0.2s; color: var(--text); }
  .social-btn:hover { border-color: var(--accent); background: rgba(13,148,136,0.06); }

  .mobile-menu { display: none; position: fixed; inset: 0; z-index: 99; background: rgba(247,255,254,0.98); backdrop-filter: blur(20px); flex-direction: column; align-items: center; justify-content: center; gap: 36px; }
  .mobile-menu.open { display: flex; }
  .mobile-menu a { font-family: var(--mono); font-size: 20px; color: var(--text); text-decoration: none; letter-spacing: 2px; transition: color 0.2s; }
  .mobile-menu a:hover { color: var(--accent); } top: 20px; right: 24px; background: none; border: none; color: var(--accent); font-size: 28px; cursor: pointer; font-family: var(--mono); }

  .cursor-glow { position: fixed; pointer-events: none; z-index: 9999; width: 300px; height: 300px; border-radius: 50%; background: radial-gradient(circle, rgba(13,148,136,0.07), transparent 70%); transform: translate(-50%, -50%); transition: left 0.15s ease, top 0.15s ease; }

  @media (max-width: 900px) {
    .nav-links, .nav-cta { display: none; }
    .hamburger { display: flex; }
    .hero { padding: 100px 24px 60px; }
    .hero-orb { display: none; }
    .section { padding: 70px 24px; }
    .contact-wrap { grid-template-columns: 1fr; gap: 48px; }
    .projects-grid { grid-template-columns: 1fr; }
    .footer { padding: 30px 24px; }
    .nav { padding: 16px 24px; }
  }
  @media (max-width: 480px) {
    .hero-name { letter-spacing: -2px; }
    .skills-grid { grid-template-columns: repeat(2, 1fr); }
  }
`;

const skills = [
  { icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" height="24" width="24"><path fill="#EE4323" d="M89.708 48.868l-.758-.414c.399.964.529 1.786.515 2.521a8.627 8.627 0 00.248-1.847 8.22 8.22 0 01-.273 2.231l.025-.385a8.52 8.52 0 01-1.074 2.558l.235-.25c-2.88 4.819-10.737 5.872-14.612.895-6.22-7.99.128-16.604 1.017-25.065 1.111-10.604-5.538-20.899-13.783-27.06 4.541 7.346-1.442 17.066-6.229 22.498-4.642 5.269-10.286 9.667-15.41 14.451-5.503 5.143-10.797 10.555-15.319 16.588-9.049 12.074-14.59 27.26-10.518 42.325 4.068 15.056 17.108 24.639 31.834 28.027-7.429-3.212-14.381-11.373-14.397-19.723-.019-9.106 5.75-16.835 12.927-21.914-.863 3.259-1.334 6.24.803 9.155 1.988 2.711 5.468 4.027 8.753 3.312 7.679-1.679 8.03-10.12 3.479-15.038-4.501-4.868-8.855-10.371-7.143-17.433.858-3.54 3.032-6.854 5.787-9.226-2.118 5.563 3.897 11.049 7.859 13.779 6.876 4.741 14.416 8.325 20.738 13.881 6.648 5.84 11.559 13.736 10.567 22.896-1.076 9.927-8.964 16.832-17.811 20.317 18.696-4.128 38.018-18.639 38.411-39.376.329-17.058-11.373-30.187-25.871-37.703z"/></svg>, name: "CodeIgniter 4", level: 95 },
  { icon: <svg xmlns="http://www.w3.org/2000/svg" fill="#000000" width="24" height="24" viewBox="0 0 24 24" role="img"><title>PHP icon</title><path d="M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z"/></svg>, name: "PHP", level: 90 },
  { icon: <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 25.6 25.6" width="24"><g fill="none" stroke="#fff"><path d="M18.983 18.636c.163-1.357.114-1.555 1.124-1.336l.257.023c.777.035 1.793-.125 2.4-.402 1.285-.596 2.047-1.592.78-1.33-2.89.596-3.1-.383-3.1-.383 3.053-4.53 4.33-10.28 3.227-11.687-3.004-3.84-8.205-2.024-8.292-1.976l-.028.005c-.57-.12-1.2-.19-1.93-.2-1.308-.02-2.3.343-3.054.914 0 0-9.277-3.822-8.846 4.807.092 1.836 2.63 13.9 5.66 10.25C8.29 15.987 9.36 14.86 9.36 14.86c.53.353 1.167.533 1.834.468l.052-.044a2.01 2.01 0 0 0 .021.518c-.78.872-.55 1.025-2.11 1.346-1.578.325-.65.904-.046 1.056.734.184 2.432.444 3.58-1.162l-.046.183c.306.245.285 1.76.33 2.842s.116 2.093.337 2.688.48 2.13 2.53 1.7c1.713-.367 3.023-.896 3.143-5.81" fill="#000" stroke="#000" stroke-linecap="butt" stroke-width="2.149" class="D"/><path d="M23.535 15.6c-2.89.596-3.1-.383-3.1-.383 3.053-4.53 4.33-10.28 3.228-11.687-3.004-3.84-8.205-2.023-8.292-1.976l-.028.005a10.31 10.31 0 0 0-1.929-.201c-1.308-.02-2.3.343-3.054.914 0 0-9.278-3.822-8.846 4.807.092 1.836 2.63 13.9 5.66 10.25C8.29 15.987 9.36 14.86 9.36 14.86c.53.353 1.167.533 1.834.468l.052-.044a2.02 2.02 0 0 0 .021.518c-.78.872-.55 1.025-2.11 1.346-1.578.325-.65.904-.046 1.056.734.184 2.432.444 3.58-1.162l-.046.183c.306.245.52 1.593.484 2.815s-.06 2.06.18 2.716.48 2.13 2.53 1.7c1.713-.367 2.6-1.32 2.725-2.906.088-1.128.286-.962.3-1.97l.16-.478c.183-1.53.03-2.023 1.085-1.793l.257.023c.777.035 1.794-.125 2.39-.402 1.285-.596 2.047-1.592.78-1.33z" fill="#336791" stroke="none"/><g class="E"><g class="B"><path d="M12.814 16.467c-.08 2.846.02 5.712.298 6.4s.875 2.05 2.926 1.612c1.713-.367 2.337-1.078 2.607-2.647l.633-5.017M10.356 2.2S1.072-1.596 1.504 7.033c.092 1.836 2.63 13.9 5.66 10.25C8.27 15.95 9.27 14.907 9.27 14.907m6.1-13.4c-.32.1 5.164-2.005 8.282 1.978 1.1 1.407-.175 7.157-3.228 11.687" class="C"/><path d="M20.425 15.17s.2.98 3.1.382c1.267-.262.504.734-.78 1.33-1.054.49-3.418.615-3.457-.06-.1-1.745 1.244-1.215 1.147-1.652-.088-.394-.69-.78-1.086-1.744-.347-.84-4.76-7.29 1.224-6.333.22-.045-1.56-5.7-7.16-5.782S7.99 8.196 7.99 8.196" stroke-linejoin="bevel"/></g><g class="C"><path d="M11.247 15.768c-.78.872-.55 1.025-2.11 1.346-1.578.325-.65.904-.046 1.056.734.184 2.432.444 3.58-1.163.35-.49-.002-1.27-.482-1.468-.232-.096-.542-.216-.94.23z"/><path d="M11.196 15.753c-.08-.513.168-1.122.433-1.836.398-1.07 1.316-2.14.582-5.537-.547-2.53-4.22-.527-4.22-.184s.166 1.74-.06 3.365c-.297 2.122 1.35 3.916 3.246 3.733" class="B"/></g></g><g fill="#fff" class="D"><path d="M10.322 8.145c-.017.117.215.43.516.472s.558-.202.575-.32-.215-.246-.516-.288-.56.02-.575.136z" stroke-width=".239"/><path d="M19.486 7.906c.016.117-.215.43-.516.472s-.56-.202-.575-.32.215-.246.516-.288.56.02.575.136z" stroke-width=".119"/></g><path d="M20.562 7.095c.05.92-.198 1.545-.23 2.524-.046 1.422.678 3.05-.413 4.68" class="B C E"/></g></svg>, name: "PostgreSQL", level: 85 },
  { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 25.6 25.6"><path d="M179.076 94.886c-3.568-.1-6.336.268-8.656 1.25-.668.27-1.74.27-1.828 1.116.357.355.4.936.713 1.428.535.893 1.473 2.096 2.32 2.72l2.855 2.053c1.74 1.07 3.703 1.695 5.398 2.766.982.625 1.963 1.428 2.945 2.098.5.357.803.938 1.428 1.16v-.135c-.312-.4-.402-.98-.713-1.428l-1.34-1.293c-1.293-1.74-2.9-3.258-4.64-4.506-1.428-.982-4.55-2.32-5.13-3.97l-.088-.1c.98-.1 2.14-.447 3.078-.715 1.518-.4 2.9-.312 4.46-.713l2.143-.625v-.4c-.803-.803-1.383-1.874-2.23-2.632-2.275-1.963-4.775-3.882-7.363-5.488-1.383-.892-3.168-1.473-4.64-2.23-.537-.268-1.428-.402-1.74-.848-.805-.98-1.25-2.275-1.83-3.436l-3.658-7.763c-.803-1.74-1.295-3.48-2.275-5.086-4.596-7.585-9.594-12.18-17.268-16.687-1.65-.937-3.613-1.34-5.7-1.83l-3.346-.18c-.715-.312-1.428-1.16-2.053-1.562-2.543-1.606-9.102-5.086-10.977-.5-1.205 2.9 1.785 5.755 2.8 7.228.76 1.026 1.74 2.186 2.277 3.346.3.758.4 1.562.713 2.365.713 1.963 1.383 4.15 2.32 5.98.5.937 1.025 1.92 1.65 2.767.357.5.982.714 1.115 1.517-.625.893-.668 2.23-1.025 3.347-1.607 5.042-.982 11.288 1.293 15 .715 1.115 2.4 3.57 4.686 2.632 2.008-.803 1.56-3.346 2.14-5.577.135-.535.045-.892.312-1.25v.1l1.83 3.703c1.383 2.186 3.793 4.462 5.8 5.98 1.07.803 1.918 2.187 3.256 2.677v-.135h-.088c-.268-.4-.67-.58-1.027-.892-.803-.803-1.695-1.785-2.32-2.677-1.873-2.498-3.523-5.265-4.996-8.12-.715-1.383-1.34-2.9-1.918-4.283-.27-.536-.27-1.34-.715-1.606-.67.98-1.65 1.83-2.143 3.034-.848 1.918-.936 4.283-1.248 6.737-.18.045-.1 0-.18.1-1.426-.356-1.918-1.83-2.453-3.078-1.338-3.168-1.562-8.254-.402-11.913.312-.937 1.652-3.882 1.117-4.774-.27-.848-1.16-1.338-1.652-2.008-.58-.848-1.203-1.918-1.605-2.855-1.07-2.5-1.605-5.265-2.766-7.764-.537-1.16-1.473-2.365-2.232-3.435-.848-1.205-1.783-2.053-2.453-3.48-.223-.5-.535-1.294-.178-1.83.088-.357.268-.5.623-.58.58-.5 2.232.134 2.812.4 1.65.67 3.033 1.294 4.416 2.23.625.446 1.295 1.294 2.098 1.518h.938c1.428.312 3.033.1 4.37.5 2.365.76 4.506 1.874 6.426 3.08 5.844 3.703 10.664 8.968 13.92 15.26.535 1.026.758 1.963 1.25 3.034.938 2.187 2.098 4.417 3.033 6.56.938 2.097 1.83 4.24 3.168 5.98.67.937 3.346 1.427 4.55 1.918.893.4 2.275.76 3.08 1.25 1.516.937 3.033 2.008 4.46 3.034.713.534 2.945 1.65 3.078 2.54zm-45.5-38.772a7.09 7.09 0 0 0-1.828.223v.1h.088c.357.714.982 1.205 1.428 1.83l1.027 2.142.088-.1c.625-.446.938-1.16.938-2.23-.268-.312-.312-.625-.535-.937-.268-.446-.848-.67-1.206-1.026z" transform="matrix(.390229 0 0 .38781 -46.300037 -16.856717)" fill-rule="evenodd" fill="#00678c"/></svg>, name: "MySQL", level: 75 },
  { icon: <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 32 32" width="24"><path d="M19.62 11.558l-3.203 2.98-2.972-5.995 1.538-3.448c.4-.7 1.024-.692 1.414 0z" fill="#ffa000"/><path d="M13.445 8.543l2.972 5.995-11.97 11.135z" fill="#f57f17"/><path d="M23.123 7.003c.572-.55 1.164-.362 1.315.417l3.116 18.105-10.328 6.2c-.36.2-1.32.286-1.32.286s-.874-.104-1.207-.3L4.447 25.673z" fill="#ffca28"/><path d="M13.445 8.543l-8.997 17.13L8.455.638c.148-.78.592-.855.988-.167z" fill="#ffa000"/></svg>, name: "Firebase", level: 82 },
  { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 255" preserveAspectRatio="xMinYMin meet"><defs><linearGradient x1="12.959%" y1="12.039%" x2="79.639%" y2="78.201%" id="a"><stop stop-color="#387EB8" offset="0%"/><stop stop-color="#366994" offset="100%"/></linearGradient><linearGradient x1="19.128%" y1="20.579%" x2="90.742%" y2="88.429%" id="b"><stop stop-color="#FFE052" offset="0%"/><stop stop-color="#FFC331" offset="100%"/></linearGradient></defs><path d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z" fill="url(#a)"/><path d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 62.518 33.897zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.131 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z" fill="url(#b)"/></svg>, name: "Python", level: 80 },
  { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 32 32"><path d="M11.622 24.74s-1.23.748.855.962c2.51.32 3.847.267 6.625-.267a10.02 10.02 0 0 0 1.763.855c-6.25 2.672-14.16-.16-9.244-1.55zm-.8-3.473s-1.336 1.015.748 1.23c2.725.267 4.862.32 8.55-.427a3.26 3.26 0 0 0 1.282.801c-7.534 2.244-15.976.214-10.58-1.603zm14.747 6.09s.908.748-1.015 1.336c-3.58 1.07-15.014 1.39-18.22 0-1.122-.48 1.015-1.175 1.7-1.282.695-.16 1.07-.16 1.07-.16-1.23-.855-8.175 1.763-3.526 2.51 12.77 2.084 23.296-.908 19.983-2.404zM12.2 17.633s-5.824 1.39-2.084 1.87c1.603.214 4.755.16 7.694-.053 2.404-.214 4.81-.64 4.81-.64s-.855.374-1.443.748c-5.93 1.55-17.312.855-14.052-.748 2.778-1.336 5.076-1.175 5.076-1.175zm10.42 5.824c5.984-3.1 3.206-6.09 1.282-5.717-.48.107-.695.214-.695.214s.16-.32.534-.427c3.794-1.336 6.786 4.007-1.23 6.09 0 0 .053-.053.107-.16zm-9.83 8.442c5.77.374 14.587-.214 14.8-2.94 0 0-.427 1.07-4.755 1.87-4.916.908-11.007.8-14.587.214 0 0 .748.64 4.542.855z" fill="#4e7896"/><path d="M18.996.001s3.313 3.366-3.152 8.442c-5.183 4.114-1.175 6.465 0 9.137-3.046-2.725-5.236-5.13-3.74-7.373C14.294 6.893 20.332 5.3 18.996.001zm-1.7 15.335c1.55 1.763-.427 3.366-.427 3.366s3.954-2.03 2.137-4.542c-1.656-2.404-2.94-3.58 4.007-7.587 0 0-10.953 2.725-5.717 8.763z" fill="#f58219"/></svg>, name: "Java", level: 75 },
  { icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="32.18585611720149 20.47 223.6851360941233 247.05999999999997" width="24" height="24"><path d="M252.71 93.61a21.67 21.67 0 0 0-2.65-10.87 20.74 20.74 0 0 0-7.87-7.67Q198.77 50 155.32 25c-7.8-4.51-15.36-4.35-23.11.23C120.69 32 63 65.09 45.81 75.06c-7.08 4.1-10.52 10.38-10.52 18.54v100.8a21.77 21.77 0 0 0 2.55 10.66 20.63 20.63 0 0 0 8 7.88c17.19 10 74.89 43.05 86.41 49.85 7.75 4.58 15.31 4.74 23.12.23q43.41-25.08 86.87-50.09a20.63 20.63 0 0 0 8-7.88 21.77 21.77 0 0 0 2.55-10.66V93.61z" fill="#004482"/><path d="M252.73 194.4a21.72 21.72 0 0 1-2.55 10.66 18.58 18.58 0 0 1-1.45 2.24L144 144l98.19-68.93a20.72 20.72 0 0 1 7.86 7.67 21.57 21.57 0 0 1 2.66 10.87c.02 33.6.02 100.79.02 100.79z" fill="#00599c"/><path d="M250.05 82.74L37.81 205.06a21.75 21.75 0 0 1-2.53-10.65V93.6c0-8.16 3.45-14.44 10.52-18.54C63 65.09 120.69 32 132.22 25.21c7.73-4.58 15.3-4.74 23.1-.23q43.41 25.08 86.87 50.09a20.72 20.72 0 0 1 7.86 7.67z" fill="#659ad2"/><path d="M148.2 184.72a39.91 39.91 0 0 1-35-20.63q-.53-.94-1-1.92A39.94 39.94 0 0 1 179 119.4c.53.64 1 1.31 1.53 2 .24.33.48.66.7 1l35.07-20.2q-1.28-2.06-2.68-4c-.49-.69-1-1.35-1.48-2A79.9 79.9 0 0 0 78 181.92c.34.64.69 1.27 1 1.9a79.91 79.91 0 0 0 136.86 3.62l-34.29-20.73a39.88 39.88 0 0 1-33.37 18.01z" fill="#fff"/></svg>, name: "C", level: 80 },
  { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 1024 1024" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" transform="scale(64)" fill="#1B1F23"/>
  </svg>, name: "Git", level: 95 },
];

const projects = [
  { emoji: <svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 64 64" stroke-width="3" stroke="#000000" fill="none"><path d="M39.93,55.72A24.86,24.86,0,1,1,56.86,32.15a37.24,37.24,0,0,1-.73,6"/><path d="M37.86,51.1A47,47,0,0,1,32,56.7"/><path d="M32,7A34.14,34.14,0,0,1,43.57,30a34.07,34.07,0,0,1,.09,4.85"/><path d="M32,7A34.09,34.09,0,0,0,20.31,32.46c0,16.2,7.28,21,11.66,24.24"/><line x1="10.37" y1="19.9" x2="53.75" y2="19.9"/><line x1="32" y1="6.99" x2="32" y2="56.7"/><line x1="11.05" y1="45.48" x2="37.04" y2="45.48"/><line x1="7.14" y1="32.46" x2="56.86" y2="31.85"/><path d="M53.57,57,58,52.56l-8-8,4.55-2.91a.38.38,0,0,0-.12-.7L39.14,37.37a.39.39,0,0,0-.46.46L42,53.41a.39.39,0,0,0,.71.13L45.57,49Z"/></svg>, bg: "linear-gradient(135deg,#f0fdfa,#e0f7f4)", tags: ["React.js","CodeIgniter4","PostgreSQL"], title: "Advanced Review Practice – SLP", desc: "A web-based system where administrator manage student records, course materials, and test data, while students access learning resources, participate in assessments, and monitor their performance." },
  { emoji: <svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 64 64" stroke-width="3" stroke="#000000" fill="none"><path d="M39.93,55.72A24.86,24.86,0,1,1,56.86,32.15a37.24,37.24,0,0,1-.73,6"/><path d="M37.86,51.1A47,47,0,0,1,32,56.7"/><path d="M32,7A34.14,34.14,0,0,1,43.57,30a34.07,34.07,0,0,1,.09,4.85"/><path d="M32,7A34.09,34.09,0,0,0,20.31,32.46c0,16.2,7.28,21,11.66,24.24"/><line x1="10.37" y1="19.9" x2="53.75" y2="19.9"/><line x1="32" y1="6.99" x2="32" y2="56.7"/><line x1="11.05" y1="45.48" x2="37.04" y2="45.48"/><line x1="7.14" y1="32.46" x2="56.86" y2="31.85"/><path d="M53.57,57,58,52.56l-8-8,4.55-2.91a.38.38,0,0,0-.12-.7L39.14,37.37a.39.39,0,0,0-.46.46L42,53.41a.39.39,0,0,0,.71.13L45.57,49Z"/></svg>, bg: "linear-gradient(135deg,#ecfdf5,#d1fae5)", tags: ["React.js","CodeIgniter4","PostgreSQL"], title: "Logemann's Evaluation and Treatment of Swallowing Disorders", desc: "A web-based application designed to facilitate student data management, book content delivery, and assessment handling by administrators, while enabling students to access resources and evaluate their performance." },
  { emoji: <svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 64 64" stroke-width="3" stroke="#000000" fill="none"><path d="M39.93,55.72A24.86,24.86,0,1,1,56.86,32.15a37.24,37.24,0,0,1-.73,6"/><path d="M37.86,51.1A47,47,0,0,1,32,56.7"/><path d="M32,7A34.14,34.14,0,0,1,43.57,30a34.07,34.07,0,0,1,.09,4.85"/><path d="M32,7A34.09,34.09,0,0,0,20.31,32.46c0,16.2,7.28,21,11.66,24.24"/><line x1="10.37" y1="19.9" x2="53.75" y2="19.9"/><line x1="32" y1="6.99" x2="32" y2="56.7"/><line x1="11.05" y1="45.48" x2="37.04" y2="45.48"/><line x1="7.14" y1="32.46" x2="56.86" y2="31.85"/><path d="M53.57,57,58,52.56l-8-8,4.55-2.91a.38.38,0,0,0-.12-.7L39.14,37.37a.39.39,0,0,0-.46.46L42,53.41a.39.39,0,0,0,.71.13L45.57,49Z"/></svg>, bg: "linear-gradient(135deg,#f0fdfd,#ccfbf1)", tags: ["React.js","CodeIgniter4","PostgreSQL"], title: "Introduction to Communicative Disorders", desc: "A web-based system for administrators to manage student records and book contents, providing students with access to learning resources." },
  { emoji: <svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 64 64" stroke-width="3" stroke="#000000" fill="none"><path d="M39.93,55.72A24.86,24.86,0,1,1,56.86,32.15a37.24,37.24,0,0,1-.73,6"/><path d="M37.86,51.1A47,47,0,0,1,32,56.7"/><path d="M32,7A34.14,34.14,0,0,1,43.57,30a34.07,34.07,0,0,1,.09,4.85"/><path d="M32,7A34.09,34.09,0,0,0,20.31,32.46c0,16.2,7.28,21,11.66,24.24"/><line x1="10.37" y1="19.9" x2="53.75" y2="19.9"/><line x1="32" y1="6.99" x2="32" y2="56.7"/><line x1="11.05" y1="45.48" x2="37.04" y2="45.48"/><line x1="7.14" y1="32.46" x2="56.86" y2="31.85"/><path d="M53.57,57,58,52.56l-8-8,4.55-2.91a.38.38,0,0,0-.12-.7L39.14,37.37a.39.39,0,0,0-.46.46L42,53.41a.39.39,0,0,0,.71.13L45.57,49Z"/></svg>, bg: "linear-gradient(135deg,#e0f7f4,#f0fdfa)", tags: ["React.js","CodeIgniter4","PostgreSQL"], title: "Clin-Ed", desc: "A web-based system in which the administrator manages student records, course data, surveys, and grades, while students access course materials, participate in surveys, and receive notifications, improving communication and academic management." },
  { emoji: <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="70" height="70" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 4h12M6 4v16M6 4H5m13 0v16m0-16h1m-1 16H6m12 0h1M6 20H5M9 7h1v1H9V7Zm5 0h1v1h-1V7Zm-5 4h1v1H9v-1Zm5 0h1v1h-1v-1Zm-3 4h2a1 1 0 0 1 1 1v4h-4v-4a1 1 0 0 1 1-1Z"/>
</svg>
, bg: "linear-gradient(135deg,#ecfeff,#cffafe)", tags: ["Java","Firebase"], title: "Society Connect : A Smart Apartment Management App", desc: "A mobile application designed to efficiently manage and streamline the day-to-day activities of a residential society.", github: "#", live: "#" },
];

const experience = [
  { date: "August 2024 — Present", role: "Junior Software Engineer", company: "Online Productivity Solutions Pvt. Ltd.", desc: "Developed and maintained backend logic for 5+ client web applications using PHP (CodeIgniter 4) and PostgreSQL. Integrated third-party APIs (email, phpoffice) to improve app functionality. Implemented authentication and role-based access control systems for secure data handling." },
  { date: "January 2024 – June 2024", role: "Software Engineering Intern", company: "Online Productivity Solutions Pvt. Ltd.", desc: "Developed RESTful APIs using CodeIgniter 4 framework and PostgreSQL to support web applications. Optimized queries for better performance and collaborated with frontend developers to integrate APIs seamlessly with user interfaces." },
];

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -999, y: -999 });
  const [skillsVisible, setSkillsVisible] = useState(false);
  const skillsRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const move = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setSkillsVisible(true); }, { threshold: 0.2 });
    if (skillsRef.current) obs.observe(skillsRef.current);
    return () => obs.disconnect();
  }, []);

  const handleSend = () => {
    if (!formData.name || !formData.email) return;
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <>
      <style>{style}</style>
      <div className="noise" />
      <div className="grid-bg" />
      <div className="cursor-glow" style={{ left: cursor.x, top: cursor.y }} />

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>✕</button>
        {["About","Skills","Projects","Experience","Contact"].map(s => (
          <a key={s} href={`#${s.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{s}</a>
        ))}
      </div>

      <nav className="nav">
        <div className="nav-logo">smita<span>.</span>tech</div>
        <ul className="nav-links">
          {["About","Skills","Projects","Experience","Contact"].map(s => (
            <li key={s}><a href={`#${s.toLowerCase()}`}>{s}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => scrollTo("contact")}>Hire Me</button>
        <button className="hamburger" onClick={() => setMenuOpen(true)}>
          <span /><span /><span />
        </button>
      </nav>

      <section id="about" className="hero">
        <div className="hero-content">
          <div className="hero-tag">Open to work</div>
          <h1 className="hero-name">Smita<span className="line2">Dike</span></h1>
          <p className="hero-title">
            Jr. Software Engineer <br />
            Building scalable, reliable backend systems<br />
            that drive seamless user experiences.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo("projects")}>View Projects →</button>
            <button className="btn-outline" onClick={() => scrollTo("contact")}>Get In Touch</button>
          </div>
          <div className="hero-stats">
            {[["2+","Years Exp"],["5+","Projects"]].map(([num,label]) => (
              <div key={label}>
                <div className="stat-num">{num}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-orb" />
      </section>

      <section id="skills" className="section" ref={skillsRef}>
        <div className="section-label">02 / Skills</div>
        <h2 className="section-title">Tech Stack</h2>
        <div className="skills-grid">
          {skills.map(s => (
            <div className="skill-card" key={s.name}>
              <div className="skill-icon">{s.icon}</div>
              <div className="skill-name">{s.name}</div>
              <div className="skill-level">
                <div className="skill-level-fill" style={{ width: skillsVisible ? `${s.level}%` : "0%" }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-label">03 / Work</div>
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map(p => (
            <div className="project-card" key={p.title}>
              <div className="project-img" style={{ background: p.bg, fontSize: 64 }}>{p.emoji}</div>
              <div className="project-body">
                <div className="project-tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <div className="section-label">04 / Experience</div>
        <h2 className="section-title">Timeline</h2>
        <div className="timeline">
          {experience.map(e => (
            <div className="timeline-item" key={e.role}>
              <div className="timeline-dot" />
              <div className="timeline-date">{e.date}</div>
              <div className="timeline-role">{e.role}</div>
              <div className="timeline-company">{e.company}</div>
              <div className="timeline-desc">{e.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="section-label">05 / Contact</div>
        <h2 className="section-title">Let's Talk</h2>
        <div className="contact-wrap">
          <div className="contact-info">
            <h3>Open to Opportunities</h3>
            <p>Currently available for full-time positions, and interesting collaborations. Let's build something great together.</p>
            {[
              { icon: <svg xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 465 512.28" width="24" heigth="24"><path fill-rule="nonzero" d="m27.59 192.83 10.23 9.15V9.31c0-5.14 4.17-9.31 9.31-9.31h279.8a9.3 9.3 0 0 1 7.17 3.37l88.35 92.07c1.74 1.8 2.6 4.12 2.6 6.44l.02 101.57 12.74-11.13c2.67-2.34 5.64-3.37 8.73-3.37 2.59 0 5.06.78 7.34 2.14 1.68 1.01 3.25 2.37 4.63 3.95 3.64 4.16 6.32 10.57 6.32 15.87v272.66c.22 1.16.23 2.34 0 3.5v4.29c0 5.76-2.36 11-6.14 14.78-3.78 3.78-9.01 6.14-14.77 6.14H20.91c-5.75 0-10.99-2.36-14.77-6.14C2.36 502.36 0 497.12 0 491.36V210.91c0-5.4 2.77-11.93 6.47-16.08l.65-.65c1.24-1.29 2.59-2.4 3.98-3.21l.96-.49c1.96-.99 4.07-1.55 6.24-1.55 3.14 0 6.15 1.06 8.83 3.46l.46.44zm288.03 4.63c-.8 17.03-5.03 30.47-12.57 40.31-7.57 9.85-17.83 14.77-30.78 14.77-12.36 0-20.6-5.24-24.75-15.74-3.49 5.16-7.54 9.07-12.11 11.65-4.61 2.59-9.43 3.88-14.49 3.88-9.95 0-17.49-4.08-22.66-12.25-5.13-8.17-7.09-19.1-5.86-32.78 1.08-11.1 3.8-21.12 8.13-30.02 4.33-8.94 9.81-15.81 16.44-20.7 6.67-4.85 13.72-7.3 21.22-7.3 5.73 0 10.79.7 15.19 2.13s9.57 4.4 15.5 8.9l-5.31 57.5c-1.29 13.47 2.59 20.21 11.66 20.21 6.95 0 12.67-3.7 17.14-11.17 4.44-7.47 6.88-17.11 7.3-28.98 1.15-25.1-3.7-44.33-14.56-57.7-10.89-13.33-27.23-20-49.04-20-13.37 0-25.21 3.35-35.54 10.02-10.33 6.67-18.54 16.33-24.61 28.97s-9.39 27.02-10.02 43.18c-.84 16.41 1.15 30.58 5.87 42.45 4.74 11.9 12.01 20.95 21.78 27.16 9.81 6.17 21.75 9.28 35.85 9.28 5.73 0 11.73-.7 17.94-2.06 6.25-1.36 11.56-3.17 15.92-5.51l3.87 14c-4.15 2.72-9.74 4.92-16.82 6.56-7.05 1.67-14.14 2.51-21.29 2.51-17.35 0-32.19-3.67-44.62-11-12.39-7.33-21.71-17.94-27.92-31.83-6.39-14.38-9.22-31.59-8.48-51.63.83-18.64 5.02-35.43 12.6-50.33 7.54-14.88 17.91-26.46 31.03-34.7 13.12-8.24 28.06-12.36 44.82-12.36 17 0 31.59 3.74 43.85 11.21 12.21 7.43 21.39 18.18 27.43 32.18 6.08 14 8.7 30.41 7.89 49.19zm-103.18 9.87c-.88 9.26-.07 16.27 2.44 21.05 2.55 4.79 6.56 7.19 12.08 7.19 3.66 0 7.15-1.6 10.43-4.85 3.28-3.21 5.94-7.64 7.96-13.3l4.61-50.3c-3.42-1.29-6.7-1.92-9.91-1.92-7.58 0-13.76 3.56-18.5 10.65-4.78 7.12-7.82 17.59-9.11 31.48zM335.29 31.42v65.61h62.96l-62.96-65.61zm71.17 84.23h-80.48c-5.14 0-9.31-4.17-9.31-9.31V18.62H56.44v199.99l173.68 155.15 176.34-154.05V115.65zm39.75 373.71-160.9-139.19-49.15 42.94c-3.47 3.04-8.76 3.08-12.28-.07l-47.82-42.72L18.62 486.01v5.35c0 .63.26 1.21.68 1.62.41.42.99.68 1.61.68h423.01a2.301 2.301 0 0 0 2.29-2.3v-2zM299.42 337.85l146.79 126.98V210.91c0-.35-.07-.73-.19-1.13l-146.6 128.07zM18.62 461.52l143.49-123.66-143.3-128.02c-.13.38-.19.74-.19 1.07v250.61z"/></svg>, label: "EMAIL", val: "smitadike26@gmail.com" },
              { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 21C15.5 17.4 19 14.1764 19 10.2C19 6.22355 15.866 3 12 3C8.13401 3 5 6.22355 5 10.2C5 14.1764 8.5 17.4 12 21Z" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>, label: "LOCATION", val: "Goa, India" },
              { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M14.05 6C15.0268 6.19057 15.9244 6.66826 16.6281 7.37194C17.3318 8.07561 17.8095 8.97326 18 9.95M14.05 2C16.0793 2.22544 17.9716 3.13417 19.4163 4.57701C20.8609 6.01984 21.7721 7.91101 22 9.94M18.5 21C9.93959 21 3 14.0604 3 5.5C3 5.11378 3.01413 4.73086 3.04189 4.35173C3.07375 3.91662 3.08968 3.69907 3.2037 3.50103C3.29814 3.33701 3.4655 3.18146 3.63598 3.09925C3.84181 3 4.08188 3 4.56201 3H7.37932C7.78308 3 7.98496 3 8.15802 3.06645C8.31089 3.12515 8.44701 3.22049 8.55442 3.3441C8.67601 3.48403 8.745 3.67376 8.88299 4.05321L10.0491 7.26005C10.2096 7.70153 10.2899 7.92227 10.2763 8.1317C10.2643 8.31637 10.2012 8.49408 10.0942 8.64506C9.97286 8.81628 9.77145 8.93713 9.36863 9.17882L8 10C9.2019 12.6489 11.3501 14.7999 14 16L14.8212 14.6314C15.0629 14.2285 15.1837 14.0271 15.3549 13.9058C15.5059 13.7988 15.6836 13.7357 15.8683 13.7237C16.0777 13.7101 16.2985 13.7904 16.74 13.9509L19.9468 15.117C20.3262 15.255 20.516 15.324 20.6559 15.4456C20.7795 15.553 20.8749 15.6891 20.9335 15.842C21 16.015 21 16.2169 21 16.6207V19.438C21 19.9181 21 20.1582 20.9007 20.364C20.8185 20.5345 20.663 20.7019 20.499 20.7963C20.3009 20.9103 20.0834 20.9262 19.6483 20.9581C19.2691 20.9859 18.8862 21 18.5 21Z" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>, label: "PHONE", val: "7261995390" },
            ].map(c => (
              <div className="contact-item" key={c.label}>
                <div className="contact-item-icon">{c.icon}</div>
                <div className="contact-item-text">
                  <div className="contact-item-label">{c.label}</div>
                  {c.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-text">© 2026 Smita Dike</div>
        <div className="footer-socials">
          {[
            [<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 1024 1024" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" transform="scale(64)" fill="#1B1F23"/>
            </svg>, "GitHub", "https://github.com/smita136"],
            [<LinkedInIcon />, "LinkedIn", "https://www.linkedin.com/in/smita-dike-652704245/"],
          ].map(([icon, label, url]) => (
            <a key={label} href={url} className="social-btn" title={label} target="_blank" rel="noreferrer">
              {icon}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}
