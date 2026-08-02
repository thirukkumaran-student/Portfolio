// import { useState, useEffect } from 'react';
// import {
//   // Github,
//   Download,
//   Camera,
//   Trophy,
//   ArrowLeft,
//   ArrowRight,
//   CheckCircle2,
//   Clock,
//   User,
// } from 'lucide-react';

// const PROJECTS = [
//   {
//     id: 'coconut-yolo',
//     category: 'Computer Vision',
//     title: 'Real-time Coconut Farm Monitoring System',
//     shortDesc: 'A YOLO-based object-detection pipeline for monitoring coconut farms.',
//     tech: ['Python', 'YOLO / Ultralytics', 'Computer Vision'],
//     github: 'https://github.com/thirukkumaran-student/coconut-classification.git',
//     metric: 'Detection accuracy: 80%+',
//     highlights: [
//       'Built on YOLO/Ultralytics for object detection',
//       'Achieves 80%+ detection accuracy',
//       'Trained over 4500+ images for detection of trees, coconuts and diseases',
//     ],
//   },
//   {
//     id: 'mango-classify',
//     category: 'Computer Vision',
//     title: 'Mango Classification using Pytorch and YOLO',
//     shortDesc: 'A classification of varieties of mangoes using deep learning and computer vision models',
//     tech: ['Python', 'YOLO / Ultralytics', 'Computer Vision'],
//     github: 'https://github.com/thirukkumaran-student/Mango_fruit_classification.git',
//     metric: 'Detection accuracy: 90+',
//     highlights: [
//       'Benchmarked YOLOv8, MobileNet, and EfficientNet on a dataset containing approximately 1,600+ images across 8 mango varieties.',
//       'nvestigated lightweight deep learning architectures for fine-grained fruit classification by analysing model accuracy, computational efficiency, and classification performance.'
//     ],
//   },
//   {
//     id: 'laundry-management',
//     category: 'Full-Stack',
//     title: 'Laundry Management System',
//     shortDesc: 'A system for managing laundry service operations.',
//     tech: ['C', 'HTML', 'CSS'],
//     github: 'https://github.com/thirukkumaran-student/laundary-management.git',
//     highlights: [
//       'Designed a laundry management system to book and maintain the laundry orders from the hostel students using linked lists, integrated backend with the frontend using Apache CGI',
//     ],
//   },
//   {
//     id: 'savings-tracker',
//     category: 'App',
//     title: 'Savings Tracker',
//     shortDesc: 'A tool for tracking personal savings goals.',
//     tech: ['HTML', 'CSS', 'JavaScript', 'React', 'TailwindCSS'],
//     github: 'https://github.com/thirukkumaran-student/REACT-MiniProject-SavingsCounter.git',
//     highlights: ['Developed a responsive savings tracking application within 1 page using React, Tailwind CSS, and reusable component-based architecture with 4+ components',
//       'Implemented persistent client-side data storage using the Local Storage API, enabling seamless savings tracking across browser sessions.'
//     ],
//   },
//   {
//     id: 'weather-app',
//     category: 'App',
//     title: 'Weather App',
//     shortDesc: 'An application for checking weather conditions.',
//     tech: ['[Add tech stack]'],
//     github: 'https://github.com/yourusername/weather-app',
//     highlights: ['[Add: API used, features like forecasts/location search]'],
//   },
// ];

// const ACHIEVEMENTS = [
//   'Solved 50+ Data Structures and Algorithms problems on LeetCode, strengthening problem-solving and algorithmic thinking.',
//   'Successfully completed the Full Stack Web Development certification offered by Maiyyam.',
//   'AI Summit 2026 Hackathon — Built a working prototype under time constraints, conducted by SSNCE'
// ];

// const STYLES = `
//   .pf-root{
//     --bg:#EEF2F4; --bg-alt:#E4EAEE; --ink:#151B23; --ink-soft:#525C68;
//     --panel:#12161D; --panel-border:#2A3340; --panel-text:#E7ECEF; --panel-text-soft:#93A0AD;
//     --amber:#C77C25; --amber-soft:#F1D9B8; --green:#26825C; --green-soft:#CFE8DC;
//     --line:#C7D0D6; --radius:9px;
//     --f-display:'Space Grotesk','Segoe UI',sans-serif;
//     --f-body:'Inter','Segoe UI',sans-serif;
//     --f-mono:'JetBrains Mono','Courier New',monospace;
//     background:var(--bg); color:var(--ink); font-family:var(--f-body);
//     min-height:100vh; line-height:1.55;
//   }
//   .pf-root *{box-sizing:border-box;}
//   .pf-wrap{max-width:1040px; margin:0 auto; padding:0 24px;}
//   .pf-nav{position:sticky; top:0; z-index:50; background:rgba(238,242,244,0.9); backdrop-filter:blur(8px); border-bottom:1px solid var(--line);}
//   .pf-nav-inner{display:flex; align-items:center; justify-content:space-between; padding:16px 0; flex-wrap:wrap; gap:12px;}
//   .pf-logo{font-family:var(--f-display); font-weight:700; font-size:1.05rem; cursor:pointer; background:none; border:none; color:var(--ink); padding:0;}
//   .pf-logo span{color:var(--amber);}
//   .pf-links{display:flex; gap:22px; align-items:center;}
//   .pf-link{font-family:var(--f-mono); font-size:0.8rem; letter-spacing:0.02em; background:none; border:none; cursor:pointer; color:var(--ink-soft); padding:4px 0;}
//   .pf-link.active{color:var(--ink); border-bottom:2px solid var(--amber);}
//   .pf-pill{display:inline-flex; align-items:center; gap:8px; font-family:var(--f-mono); font-size:0.72rem; color:var(--green); background:var(--green-soft); border:1px solid rgba(38,130,92,0.25); padding:5px 11px; border-radius:999px;}
//   .pf-dot{width:7px;height:7px;border-radius:50%;background:var(--green); animation:pf-pulse 2.2s infinite;}
//   @keyframes pf-pulse{0%{box-shadow:0 0 0 0 rgba(38,130,92,.45);}70%{box-shadow:0 0 0 7px rgba(38,130,92,0);}100%{box-shadow:0 0 0 0 rgba(38,130,92,0);}}
//   @media (prefers-reduced-motion: reduce){.pf-dot{animation:none;}}

//   .pf-eyebrow{font-family:var(--f-mono); font-size:0.78rem; letter-spacing:0.08em; color:var(--amber); text-transform:uppercase; margin-bottom:12px;}
//   .pf-hero{padding:56px 0 48px; display:grid; grid-template-columns:220px 1fr; gap:40px; align-items:start;}
//   @media (max-width:680px){.pf-hero{grid-template-columns:1fr;}}
//   .pf-photo{width:100%; aspect-ratio:1/1; border:2px dashed var(--line); border-radius:var(--radius); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; color:var(--ink-soft); background:var(--bg-alt);}
//   .pf-photo span{font-family:var(--f-mono); font-size:0.72rem;}
//   h1.pf-name{font-family:var(--f-display); font-weight:700; font-size:clamp(2.2rem,5vw,3.4rem); margin:0 0 6px; letter-spacing:-0.01em;}
//   .pf-role{font-family:var(--f-display); font-weight:500; font-size:clamp(1rem,2vw,1.25rem); color:var(--ink-soft); margin:0 0 24px;}
//   .pf-console{background:var(--panel); border:1px solid var(--panel-border); border-radius:var(--radius); color:var(--panel-text); overflow:hidden; margin-bottom:20px;}
//   .pf-console-head{display:flex; align-items:center; justify-content:space-between; padding:10px 16px; border-bottom:1px solid var(--panel-border); font-family:var(--f-mono); font-size:0.72rem; color:var(--panel-text-soft);}
//   .pf-console-head .pf-online{color:var(--green);}
//   .pf-console-body{display:grid; grid-template-columns:repeat(2,1fr);}
//   @media (max-width:520px){.pf-console-body{grid-template-columns:1fr;}}
//   .pf-field{padding:12px 16px; border-bottom:1px solid var(--panel-border);}
//   .pf-console-body .pf-field:nth-child(odd){border-right:1px solid var(--panel-border);}
//   @media (max-width:520px){.pf-console-body .pf-field:nth-child(odd){border-right:none;}}
//   .pf-field .pf-k{font-family:var(--f-mono); font-size:0.65rem; color:var(--panel-text-soft); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:3px;}
//   .pf-field .pf-v{font-family:var(--f-mono); font-size:0.86rem;}

//   .pf-btn{display:inline-flex; align-items:center; gap:8px; font-family:var(--f-mono); font-size:0.82rem; padding:10px 16px; border-radius:7px; text-decoration:none; border:1px solid transparent; cursor:pointer;}
//   .pf-btn-primary{background:var(--ink); color:#fff;}
//   .pf-btn-primary:hover{background:#000;}
//   .pf-btn-outline{background:transparent; border:1px solid var(--line); color:var(--ink);}
//   .pf-btn-outline:hover{border-color:var(--amber); color:var(--amber);}
//   .pf-btn-row{display:flex; gap:12px; flex-wrap:wrap; align-items:center;}
//   .pf-placeholder-note{font-family:var(--f-mono); font-size:0.68rem; color:var(--ink-soft); margin-top:8px;}

//   .pf-section{padding:52px 0; border-top:1px solid var(--line);}
//   .pf-section-head{display:flex; align-items:baseline; justify-content:space-between; margin-bottom:26px; flex-wrap:wrap; gap:8px;}
//   h2.pf-section-title{font-family:var(--f-display); font-weight:600; font-size:1.5rem; margin:0;}
//   .pf-section-note{font-family:var(--f-mono); font-size:0.75rem; color:var(--ink-soft);}

//   .pf-achievements{display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:14px;}
//   .pf-ach-card{border:1px solid var(--line); border-radius:var(--radius); padding:16px; background:#fff; display:flex; gap:12px; align-items:flex-start;}
//   .pf-ach-card svg{color:var(--amber); flex-shrink:0; margin-top:2px;}
//   .pf-ach-card p{margin:0; font-size:0.88rem; color:var(--ink-soft); font-style:italic;}

//   .pf-project-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:18px;}
//   .pf-card{border:1px solid var(--line); border-radius:var(--radius); background:#fff; padding:22px; cursor:pointer; transition:border-color .15s ease, transform .15s ease; text-align:left;}
//   .pf-card:hover{border-color:var(--amber); transform:translateY(-2px);}
//   .pf-card h3{font-family:var(--f-display); font-size:1.15rem; margin:8px 0;}
//   .pf-card p{margin:0 0 14px; font-size:0.9rem; color:var(--ink-soft);}
//   .pf-card-foot{display:flex; align-items:center; justify-content:space-between; font-family:var(--f-mono); font-size:0.74rem; color:var(--amber);}
//   .pf-tags{display:flex; flex-wrap:wrap; gap:8px; margin-bottom:6px;}
//   .pf-tag{font-family:var(--f-mono); font-size:0.7rem; color:var(--ink-soft); border:1px solid var(--line); border-radius:5px; padding:3px 8px;}

//   .pf-badge{display:inline-flex; align-items:center; gap:6px; font-family:var(--f-mono); font-size:0.74rem; padding:5px 10px; border-radius:999px;}
//   .pf-badge.complete{background:var(--green-soft); color:var(--green);}
//   .pf-badge.progress{background:var(--amber-soft); color:var(--amber);}
//   .pf-metric{font-family:var(--f-mono); font-size:0.85rem; color:var(--green); background:var(--green-soft); display:inline-block; padding:5px 10px; border-radius:6px; margin:10px 0;}

//   .pf-detail-title{font-family:var(--f-display); font-weight:700; font-size:clamp(1.8rem,4vw,2.6rem); margin:4px 0 8px;}
//   .pf-detail-sub{color:var(--ink-soft); max-width:620px; margin-bottom:20px;}
//   .pf-highlights{margin:20px 0; padding:0; list-style:none;}
//   .pf-highlights li{position:relative; padding-left:20px; margin-bottom:10px; font-size:0.95rem; color:var(--ink-soft);}
//   .pf-highlights li:before{content:'\\2192'; position:absolute; left:0; color:var(--amber);}

//   .pf-gallery{display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:14px; margin-top:14px;}
//   .pf-shot{aspect-ratio:16/10; border:2px dashed var(--line); border-radius:var(--radius); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:var(--ink-soft); background:var(--bg-alt);}
//   .pf-shot span{font-family:var(--f-mono); font-size:0.7rem;}

//   .pf-back{display:inline-flex; align-items:center; gap:6px; font-family:var(--f-mono); font-size:0.78rem; background:none; border:none; color:var(--ink-soft); cursor:pointer; padding:0; margin-bottom:20px;}
//   .pf-back:hover{color:var(--amber);}

//   .pf-footer{background:var(--panel); color:var(--panel-text); padding:40px 0; margin-top:10px; text-align:center;}
//   .pf-footer p{font-family:var(--f-mono); font-size:0.75rem; color:var(--panel-text-soft); margin:0;}
// `;

// export default function Portfolio() {
//   const [view, setView] = useState('home');
//   const [selectedId, setSelectedId] = useState(null);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [view, selectedId]);

//   const goHome = () => setView('home');
//   const goProjects = () => setView('projects');
//   const openProject = (id) => {
//     setSelectedId(id);
//     setView('detail');
//   };

//   const selectedProject = PROJECTS.find((p) => p.id === selectedId);

//   return (
//     <div className="pf-root">
//       <style>{STYLES}</style>

//       <header className="pf-nav">
//         <div className="pf-wrap pf-nav-inner">
//           <button className="pf-logo" onClick={goHome}>
//             TH<span>_</span>
//           </button>
//           <nav className="pf-links">
//             <button
//               className={'pf-link' + (view === 'home' ? ' active' : '')}
//               onClick={goHome}
//             >
//               Home
//             </button>
//             <button
//               className={'pf-link' + (view !== 'home' ? ' active' : '')}
//               onClick={goProjects}
//             >
//               Projects
//             </button>
//           </nav>
//           <span className="pf-pill">
//             <span className="pf-dot"></span> open to internships
//           </span>
//         </div>
//       </header>

//       {view === 'home' && (
//         <>
//           <section className="pf-wrap pf-hero">
//             <div className="pf-photo">
//               <User size={28} />
//               <span>[Add your photo]</span>
//             </div>
//             <div>
//               <div className="pf-eyebrow">// software engineering &amp; AI development</div>
//               <h1 className="pf-name">Thirukkumaran V M</h1>
//               <p className="pf-role">Fast paced learning and thoughtfully implemented </p>

//               <div className="pf-console">
//                 <div className="pf-console-head">
//                   <span>thiru.status</span>
//                   <span className="pf-online">{'\u25CF'} online</span>
//                 </div>
//                 <div className="pf-console-body">
//                   <div className="pf-field">
//                     <div className="pf-k">Institution</div>
//                     <div className="pf-v">SSN College of Engineering, Chennai</div>
//                   </div>
//                   <div className="pf-field">
//                     <div className="pf-k">Program</div>
//                     <div className="pf-v">B.Tech Information Technology</div>
//                   </div>
//                   <div className="pf-field">
//                     <div className="pf-k">Batch</div>
//                     <div className="pf-v">{'2024 \u2013 2028 \u00b7 Pre-final year'}</div>
//                   </div>
//                   <div className="pf-field">
//                     <div className="pf-k">CGPA</div>
//                     <div className="pf-v">7.9 / 10</div>
//                   </div>
//                   <div className="pf-field">
//                     <div className="pf-k">Focus</div>
//                     <div className="pf-v">Software Engineering &amp; AI development</div>
//                   </div>
//                   <div className="pf-field">
//                     <div className="pf-k">Location</div>
//                     <div className="pf-v">Chennai, IN</div>
//                   </div>
//                 </div>
//               </div>

//               <div className="pf-btn-row">
//                 <a className="pf-btn pf-btn-primary" href="https://drive.google.com/file/d/1NRILQkGVuZCgQOBhBN-ywwPLX3gWChvt/view?usp=drive_link">
//                   <Download size={15} /> Download Resume
//                 </a>
//                 <button className="pf-btn pf-btn-outline" onClick={goProjects}>
//                   View Projects <ArrowRight size={15} />
//                 </button>
//               </div>
//             </div>
//           </section>

//           <section className="pf-wrap pf-section">
//             <div className="pf-section-head">
//               <h2 className="pf-section-title">Achievements</h2>
//             </div>
//             <div className="pf-achievements">
//               {ACHIEVEMENTS.map((a, i) => (
//                 <div className="pf-ach-card" key={i}>
//                   <Trophy size={18} />
//                   <p>{a}</p>
//                 </div>
//               ))}
//             </div>
//           </section>
//         </>
//       )}

//       {view === 'projects' && (
//         <section className="pf-wrap pf-section" style={{ borderTop: 'none', paddingTop: '48px' }}>
//           <div className="pf-section-head">
//             <h2 className="pf-section-title">Projects</h2>
//             <span className="pf-section-note">{PROJECTS.length} total</span>
//           </div>
//           <div className="pf-project-grid">
//             {PROJECTS.map((p) => (
//               <button className="pf-card" key={p.id} onClick={() => openProject(p.id)}>
//                 <div className="pf-eyebrow" style={{ marginBottom: 0 }}>
//                   // {p.category}
//                 </div>
//                 <h3>{p.title}</h3>
//                 <p>{p.shortDesc}</p>
//                 <div className="pf-tags">
//                   {p.tech.slice(0, 3).map((t) => (
//                     <span className="pf-tag" key={t}>
//                       {t}
//                     </span>
//                   ))}
//                 </div>
//                 <div className="pf-card-foot">
//                   <span>view details</span>
//                   <ArrowRight size={14} />
//                 </div>
//               </button>
//             ))}
//           </div>
//         </section>
//       )}

//       {view === 'detail' && selectedProject && (
//         <section className="pf-wrap pf-section" style={{ borderTop: 'none', paddingTop: '48px' }}>
//           <button className="pf-back" onClick={goProjects}>
//             <ArrowLeft size={14} /> Back to projects
//           </button>

//           <div className="pf-eyebrow">// {selectedProject.category}</div>
//           <h1 className="pf-detail-title">{selectedProject.title}</h1>
//           <p className="pf-detail-sub">{selectedProject.shortDesc}</p>

//           {selectedProject.status && (
//             <div className="pf-btn-row" style={{ marginBottom: '4px' }}>
//               {selectedProject.status.map((s) => (
//                 <span
//                   className={'pf-badge ' + (s.state === 'complete' ? 'complete' : 'progress')}
//                   key={s.label}
//                 >
//                   {s.state === 'complete' ? <CheckCircle2 size={13} /> : <Clock size={13} />}
//                   {s.label}: {s.state === 'complete' ? 'complete' : 'in progress'}
//                 </span>
//               ))}
//             </div>
//           )}

//           {selectedProject.metric && <div className="pf-metric">{selectedProject.metric}</div>}

//           <div className="pf-tags" style={{ margin: '14px 0' }}>
//             {selectedProject.tech.map((t) => (
//               <span className="pf-tag" key={t}>
//                 {t}
//               </span>
//             ))}
//           </div>

//           <ul className="pf-highlights">
//             {selectedProject.highlights.map((h, i) => (
//               <li key={i}>{h}</li>
//             ))}
//           </ul>

//           <div className="pf-btn-row">
//             <a
//               className="pf-btn pf-btn-outline"
//               href={selectedProject.github}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <GithubIcon size={15} /> View on GitHub
//             </a>
//           </div>
//           <div className="pf-placeholder-note">
//             [Replace the GitHub link above with your actual repo URL]
//           </div>

//           <h2 className="pf-section-title" style={{ marginTop: '36px', marginBottom: '14px', fontSize: '1.1rem' }}>
//             Screenshots
//           </h2>
//           <div className="pf-gallery">
//             {[1, 2, 3].map((n) => (
//               <div className="pf-shot" key={n}>
//                 <Camera size={22} />
//                 <span>[Add project screenshot {n}]</span>
//               </div>
//             ))}
//           </div>
//         </section>
//       )}

//       <footer className="pf-footer">
//         <div className="pf-wrap">
//           <p>{'[Add contact links \u2014 email, GitHub, LinkedIn]'}</p>
//         </div>
//       </footer>
//     </div>
//   );
// }
import { useState, useEffect } from 'react';
import profileImg from '../src/assets/linkedin.jpeg'
import coconutImg1 from '../src/assets/count.jpg'
import coconutImg2 from '../src/assets/tree.jpg'
import coconutImg3 from '../src/assets/grayleaf.jpg'

import mangoImg1 from '../src/assets/mango1.png'
import mangoImg2 from '../src/assets/mango2.png'
import mangoImg3 from '../src/assets/mango3.png'

import laundry1 from '../src/assets/laundry1.png'
import laundry2 from '../src/assets/laundry2.png'
import laundry3 from '../src/assets/laundry3.png'

import saving1 from '../src/assets/savings1.png'
import saving2 from '../src/assets/savings2.png'

import weather1 from '../src/assets/weather1.png'
import weather2 from '../src/assets/weather2.png'
import weather3 from '../src/assets/weather3.png'


import {
  Download,
  // Camera,
  Trophy,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  // User,
} from 'lucide-react';

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.77 10.78.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.16.69-3.83-1.34-3.83-1.34-.52-1.32-1.26-1.67-1.26-1.67-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.65 1.24 3.3.95.1-.73.4-1.24.72-1.53-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.16a10.9 10.9 0 0 1 5.72 0c2.18-1.47 3.14-1.16 3.14-1.16.62 1.57.23 2.73.11 3.02.73.79 1.17 1.8 1.17 3.04 0 4.35-2.65 5.31-5.18 5.59.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .3.2.66.79.55A11.03 11.03 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5Z"/>
    </svg>
  );
}

const PROJECTS = [
  {
    id: 'coconut-yolo',
    category: 'Computer Vision',
    title: 'Real-time Coconut Farm Monitoring System',
    shortDesc: 'A YOLO-based object-detection pipeline for monitoring coconut farms.',
    tech: ['Python', 'YOLO / Ultralytics', 'Computer Vision'],
    github: 'https://github.com/thirukkumaran-student/coconut-classification.git',
    metric: 'Detection accuracy: 80%+',
    highlights: [
      'Built on YOLO/Ultralytics for object detection',
      'Achieves 80%+ detection accuracy',
      'Trained over 4500+ images for detection of trees, coconuts and diseases',
    ],
    screenshots : [
      coconutImg1,
      coconutImg2,
      coconutImg3
    ]
  },
  {
    id: 'mango-classify',
    category: 'Computer Vision',
    title: 'Mango Classification using Pytorch and YOLO',
    shortDesc: 'A classification of varieties of mangoes using deep learning and computer vision models',
    tech: ['Python', 'YOLO / Ultralytics', 'Computer Vision'],
    github: 'https://github.com/thirukkumaran-student/Mango_fruit_classification.git',
    metric: 'Detection accuracy: 90+',
    highlights: [
      'Benchmarked YOLOv8, MobileNet, and EfficientNet on a dataset containing approximately 1,600+ images across 8 mango varieties.',
      'Investigated lightweight deep learning architectures for fine-grained fruit classification by analysing model accuracy, computational efficiency, and classification performance.'
    ],
    screenshots : [
      mangoImg1,
      mangoImg2,
      mangoImg3
    ]
  },
  {
    id: 'laundry-management',
    category: 'Full-Stack',
    title: 'Laundry Management System',
    shortDesc: 'A system for managing laundry service operations.',
    tech: ['C', 'HTML', 'CSS'],
    github: 'https://github.com/thirukkumaran-student/laundary-management.git',
    highlights: [
      'Designed a laundry management system to book and maintain the laundry orders from the hostel students using linked lists, integrated backend with the frontend using Apache CGI',
    ],
    screenshots : [
      laundry1,
      laundry2,
      laundry3
    ]
  },
  {
    id: 'savings-tracker',
    category: 'App',
    title: 'Savings Tracker',
    shortDesc: 'A tool for tracking personal savings goals.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'TailwindCSS'],
    github: 'https://github.com/thirukkumaran-student/REACT-MiniProject-SavingsCounter.git',
    highlights: ['Developed a responsive savings tracking application within 1 page using React, Tailwind CSS, and reusable component-based architecture with 4+ components',
      'Implemented persistent client-side data storage using the Local Storage API, enabling seamless savings tracking across browser sessions.'
    ],
    screenshots : [
      saving1,
      saving2
    ]
  },
  {
    id: 'weather-app',
    category: 'App',
    title: 'Weather App',
    shortDesc: 'An application for checking weather conditions.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/yourusername/weather-app',
    highlights: ['Built a responsive weather dashboard consuming the OpenWeather REST API, displaying real-time temperature, humidity, and live conditions for any searched city.',
      'Implemented asynchronous data fetching with the Fetch API and async/await, including error handling for invalid city names and failed network requests',
      'Designed a mobile-first responsive layout with Bootstrap, tested across mobile, tablet, and desktop breakpoints'],
      screenshots : [
      weather1,
      weather2,
      weather3
    ]
  },

];

const ACHIEVEMENTS = [
  'Solved 50+ Data Structures and Algorithms problems on LeetCode, strengthening problem-solving and algorithmic thinking.',
  'Successfully completed the Full Stack Web Development certification offered by Maiyyam.',
  'AI Summit 2026 Hackathon — Built a working prototype under time constraints, conducted by SSNCE'
];

const STYLES = `
  .pf-root{
    --bg:#EEF2F4; --bg-alt:#E4EAEE; --ink:#151B23; --ink-soft:#525C68;
    --panel:#12161D; --panel-border:#2A3340; --panel-text:#E7ECEF; --panel-text-soft:#93A0AD;
    --amber:#C77C25; --amber-soft:#F1D9B8; --green:#26825C; --green-soft:#CFE8DC;
    --line:#C7D0D6; --radius:9px;
    --f-display:'Space Grotesk','Segoe UI',sans-serif;
    --f-body:'Inter','Segoe UI',sans-serif;
    --f-mono:'JetBrains Mono','Courier New',monospace;
    background:var(--bg); color:var(--ink); font-family:var(--f-body);
    min-height:100vh; line-height:1.55;
  }
    .pf-footer {
    padding: 30px 0;
    border-top: 1px solid #e5e7eb;
    margin-top: 80px;
}

.footer-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

.footer-left h3 {
    margin: 0;
    font-size: 22px;
}

.footer-left p {
    margin-top: 6px;
    color: #666;
}

.footer-right {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
}

.footer-right a {
    color: #444;
    text-decoration: none;
    transition: 0.2s;
}

.footer-right a:hover {
    color: #2563eb;
}
  .pf-root *{box-sizing:border-box;}
  .pf-wrap{max-width:1040px; margin:0 auto; padding:0 24px;}
  .pf-nav{position:sticky; top:0; z-index:50; background:rgba(238,242,244,0.9); backdrop-filter:blur(8px); border-bottom:1px solid var(--line);}
  .pf-nav-inner{display:flex; align-items:center; justify-content:space-between; padding:16px 0; flex-wrap:wrap; gap:12px;}
  .pf-logo{font-family:var(--f-display); font-weight:700; font-size:1.05rem; cursor:pointer; background:none; border:none; color:var(--ink); padding:0;}
  .pf-logo span{color:var(--amber);}
  .pf-links{display:flex; gap:22px; align-items:center;}
  .pf-link{font-family:var(--f-mono); font-size:0.8rem; letter-spacing:0.02em; background:none; border:none; cursor:pointer; color:var(--ink-soft); padding:4px 0;}
  .pf-link.active{color:var(--ink); border-bottom:2px solid var(--amber);}
  .pf-pill{display:inline-flex; align-items:center; gap:8px; font-family:var(--f-mono); font-size:0.72rem; color:var(--green); background:var(--green-soft); border:1px solid rgba(38,130,92,0.25); padding:5px 11px; border-radius:999px;}
  .pf-dot{width:7px;height:7px;border-radius:50%;background:var(--green); animation:pf-pulse 2.2s infinite;}
  @keyframes pf-pulse{0%{box-shadow:0 0 0 0 rgba(38,130,92,.45);}70%{box-shadow:0 0 0 7px rgba(38,130,92,0);}100%{box-shadow:0 0 0 0 rgba(38,130,92,0);}}
  @media (prefers-reduced-motion: reduce){.pf-dot{animation:none;}}

  .pf-eyebrow{font-family:var(--f-mono); font-size:0.78rem; letter-spacing:0.08em; color:var(--amber); text-transform:uppercase; margin-bottom:12px;}
  .pf-hero{padding:56px 0 48px; display:grid; grid-template-columns:220px 1fr; gap:40px; align-items:start;}
  @media (max-width:680px){.pf-hero{grid-template-columns:1fr;}}
  .pf-photo{width:100%; aspect-ratio:1/1; border:2px dashed var(--line); border-radius:var(--radius); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; color:var(--ink-soft); background:var(--bg-alt);}
  .pf-photo span{font-family:var(--f-mono); font-size:0.72rem;}
  h1.pf-name{font-family:var(--f-display); font-weight:700; font-size:clamp(2.2rem,5vw,3.4rem); margin:0 0 6px; letter-spacing:-0.01em;}
  .pf-role{font-family:var(--f-display); font-weight:500; font-size:clamp(1rem,2vw,1.25rem); color:var(--ink-soft); margin:0 0 24px;}
  .pf-console{background:var(--panel); border:1px solid var(--panel-border); border-radius:var(--radius); color:var(--panel-text); overflow:hidden; margin-bottom:20px;}
  .pf-console-head{display:flex; align-items:center; justify-content:space-between; padding:10px 16px; border-bottom:1px solid var(--panel-border); font-family:var(--f-mono); font-size:0.72rem; color:var(--panel-text-soft);}
  .pf-console-head .pf-online{color:var(--green);}
  .pf-console-body{display:grid; grid-template-columns:repeat(2,1fr);}
  @media (max-width:520px){.pf-console-body{grid-template-columns:1fr;}}
  .pf-field{padding:12px 16px; border-bottom:1px solid var(--panel-border);}
  .pf-console-body .pf-field:nth-child(odd){border-right:1px solid var(--panel-border);}
  @media (max-width:520px){.pf-console-body .pf-field:nth-child(odd){border-right:none;}}
  .pf-field .pf-k{font-family:var(--f-mono); font-size:0.65rem; color:var(--panel-text-soft); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:3px;}
  .pf-field .pf-v{font-family:var(--f-mono); font-size:0.86rem;}

  .pf-btn{display:inline-flex; align-items:center; gap:8px; font-family:var(--f-mono); font-size:0.82rem; padding:10px 16px; border-radius:7px; text-decoration:none; border:1px solid transparent; cursor:pointer;}
  .pf-btn-primary{background:var(--ink); color:#fff;}
  .pf-btn-primary:hover{background:#000;}
  .pf-btn-outline{background:transparent; border:1px solid var(--line); color:var(--ink);}
  .pf-btn-outline:hover{border-color:var(--amber); color:var(--amber);}
  .pf-btn-row{display:flex; gap:12px; flex-wrap:wrap; align-items:center;}
  .pf-placeholder-note{font-family:var(--f-mono); font-size:0.68rem; color:var(--ink-soft); margin-top:8px;}

  .pf-section{padding:52px 0; border-top:1px solid var(--line);}
  .pf-section-head{display:flex; align-items:baseline; justify-content:space-between; margin-bottom:26px; flex-wrap:wrap; gap:8px;}
  h2.pf-section-title{font-family:var(--f-display); font-weight:600; font-size:1.5rem; margin:0;}
  .pf-section-note{font-family:var(--f-mono); font-size:0.75rem; color:var(--ink-soft);}

  .pf-achievements{display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:14px;}
  .pf-ach-card{border:1px solid var(--line); border-radius:var(--radius); padding:16px; background:#fff; display:flex; gap:12px; align-items:flex-start;}
  .pf-ach-card svg{color:var(--amber); flex-shrink:0; margin-top:2px;}
  .pf-ach-card p{margin:0; font-size:0.88rem; color:var(--ink-soft); font-style:italic;}

  .pf-project-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:18px;}
  .pf-card{border:1px solid var(--line); border-radius:var(--radius); background:#fff; padding:22px; cursor:pointer; transition:border-color .15s ease, transform .15s ease; text-align:left;}
  .pf-card:hover{border-color:var(--amber); transform:translateY(-2px);}
  .pf-card h3{font-family:var(--f-display); font-size:1.15rem; margin:8px 0;}
  .pf-card p{margin:0 0 14px; font-size:0.9rem; color:var(--ink-soft);}
  .pf-card-foot{display:flex; align-items:center; justify-content:space-between; font-family:var(--f-mono); font-size:0.74rem; color:var(--amber);}
  .pf-tags{display:flex; flex-wrap:wrap; gap:8px; margin-bottom:6px;}
  .pf-tag{font-family:var(--f-mono); font-size:0.7rem; color:var(--ink-soft); border:1px solid var(--line); border-radius:5px; padding:3px 8px;}

  .pf-badge{display:inline-flex; align-items:center; gap:6px; font-family:var(--f-mono); font-size:0.74rem; padding:5px 10px; border-radius:999px;}
  .pf-badge.complete{background:var(--green-soft); color:var(--green);}
  .pf-badge.progress{background:var(--amber-soft); color:var(--amber);}
  .pf-metric{font-family:var(--f-mono); font-size:0.85rem; color:var(--green); background:var(--green-soft); display:inline-block; padding:5px 10px; border-radius:6px; margin:10px 0;}

  .pf-detail-title{font-family:var(--f-display); font-weight:700; font-size:clamp(1.8rem,4vw,2.6rem); margin:4px 0 8px;}
  .pf-detail-sub{color:var(--ink-soft); max-width:620px; margin-bottom:20px;}
  .pf-highlights{margin:20px 0; padding:0; list-style:none;}
  .pf-highlights li{position:relative; padding-left:20px; margin-bottom:10px; font-size:0.95rem; color:var(--ink-soft);}
  .pf-highlights li:before{content:'\\2192'; position:absolute; left:0; color:var(--amber);}

  .pf-gallery{display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:14px; margin-top:14px;}
  .pf-shot{aspect-ratio:16/10; border:2px dashed var(--line); border-radius:var(--radius); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:var(--ink-soft); background:var(--bg-alt);}
  .pf-shot span{font-family:var(--f-mono); font-size:0.7rem;}

  .pf-back{display:inline-flex; align-items:center; gap:6px; font-family:var(--f-mono); font-size:0.78rem; background:none; border:none; color:var(--ink-soft); cursor:pointer; padding:0; margin-bottom:20px;}
  .pf-back:hover{color:var(--amber);}

  .pf-footer{background:var(--panel); color:var(--panel-text); padding:40px 0; margin-top:10px; text-align:center;}
  .pf-footer p{font-family:var(--f-mono); font-size:0.75rem; color:var(--panel-text-soft); margin:0;}
  .pf-photo {
    width: 250px;
    height: 250px;
    border-radius: 50%;
    overflow: hidden;
    border: 4px solid #2563eb;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f5f5f5;
    box-shadow: 0 15px 35px rgba(0,0,0,0.15);
}

.profile-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
    .pf-gallery{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
    gap:20px;
}

.pf-screenshot{
    width:100%;
    border-radius:12px;
    object-fit:cover;
    border:1px solid #ddd;
    box-shadow:0 10px 30px rgba(0,0,0,.12);
    transition:.3s;
}

.pf-screenshot:hover{
    transform:scale(1.03);
}
`;

export default function Portfolio() {
  const [view, setView] = useState('home');
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, selectedId]);

  const goHome = () => setView('home');
  const goProjects = () => setView('projects');
  const openProject = (id) => {
    setSelectedId(id);
    setView('detail');
  };

  const selectedProject = PROJECTS.find((p) => p.id === selectedId);

  return (
    <div className="pf-root">
      <style>{STYLES}</style>

      <header className="pf-nav">
        <div className="pf-wrap pf-nav-inner">
          <button className="pf-logo" onClick={goHome}>
            TH<span>_</span>
          </button>
          <nav className="pf-links">
            <button
              className={'pf-link' + (view === 'home' ? ' active' : '')}
              onClick={goHome}
            >
              Home
            </button>
            <button
              className={'pf-link' + (view !== 'home' ? ' active' : '')}
              onClick={goProjects}
            >
              Projects
            </button>
          </nav>
          <span className="pf-pill">
            <span className="pf-dot"></span> open to internships
          </span>
        </div>
      </header>

      {view === 'home' && (
        <>
          <section className="pf-wrap pf-hero">
            <div className="pf-photo">
              <img
                src={profileImg}
                alt="V. M. Thirukkumaran"
                className="profile-image"
              />
            </div>
            <div>
              <div className="pf-eyebrow">// software engineering &amp; AI development</div>
              <h1 className="pf-name">Thirukkumaran V M</h1>
              <p className="pf-role">Fast paced learning and thoughtfully implemented </p>

              <div className="pf-console">
                <div className="pf-console-head">
                  <span>thiru.status</span>
                  <span className="pf-online">{'\u25CF'} online</span>
                </div>
                <div className="pf-console-body">
                  <div className="pf-field">
                    <div className="pf-k">Institution</div>
                    <div className="pf-v">SSN College of Engineering, Chennai</div>
                  </div>
                  <div className="pf-field">
                    <div className="pf-k">Program</div>
                    <div className="pf-v">B.Tech Information Technology</div>
                  </div>
                  <div className="pf-field">
                    <div className="pf-k">Batch</div>
                    <div className="pf-v">{'2024 \u2013 2028 \u00b7 Pre-final year'}</div>
                  </div>
                  <div className="pf-field">
                    <div className="pf-k">CGPA</div>
                    <div className="pf-v">7.9 / 10</div>
                  </div>
                  <div className="pf-field">
                    <div className="pf-k">Focus</div>
                    <div className="pf-v">Software Engineering &amp; AI development</div>
                  </div>
                  <div className="pf-field">
                    <div className="pf-k">Location</div>
                    <div className="pf-v">Chennai, IN</div>
                  </div>
                </div>
              </div>

              <div className="pf-btn-row">
                <a className="pf-btn pf-btn-primary" href="https://drive.google.com/file/d/1NRILQkGVuZCgQOBhBN-ywwPLX3gWChvt/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                  <Download size={15} /> Download Resume
                </a>
                <button className="pf-btn pf-btn-outline" onClick={goProjects}>
                  View Projects <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </section>

          <section className="pf-wrap pf-section">
            <div className="pf-section-head">
              <h2 className="pf-section-title">Achievements</h2>
            </div>
            <div className="pf-achievements">
              {ACHIEVEMENTS.map((a, i) => (
                <div className="pf-ach-card" key={i}>
                  <Trophy size={18} />
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {view === 'projects' && (
        <section className="pf-wrap pf-section" style={{ borderTop: 'none', paddingTop: '48px' }}>
          <div className="pf-section-head">
            <h2 className="pf-section-title">Projects</h2>
            <span className="pf-section-note">{PROJECTS.length} total</span>
          </div>
          <div className="pf-project-grid">
            {PROJECTS.map((p) => (
              <button className="pf-card" key={p.id} onClick={() => openProject(p.id)}>
                <div className="pf-eyebrow" style={{ marginBottom: 0 }}>
                  // {p.category}
                </div>
                <h3>{p.title}</h3>
                <p>{p.shortDesc}</p>
                <div className="pf-tags">
                  {p.tech.slice(0, 3).map((t) => (
                    <span className="pf-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pf-card-foot">
                  <span>view details</span>
                  <ArrowRight size={14} />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {view === 'detail' && selectedProject && (
        <section className="pf-wrap pf-section" style={{ borderTop: 'none', paddingTop: '48px' }}>
          <button className="pf-back" onClick={goProjects}>
            <ArrowLeft size={14} /> Back to projects
          </button>

          <div className="pf-eyebrow">// {selectedProject.category}</div>
          <h1 className="pf-detail-title">{selectedProject.title}</h1>
          <p className="pf-detail-sub">{selectedProject.shortDesc}</p>

          {selectedProject.status && (
            <div className="pf-btn-row" style={{ marginBottom: '4px' }}>
              {selectedProject.status.map((s) => (
                <span
                  className={'pf-badge ' + (s.state === 'complete' ? 'complete' : 'progress')}
                  key={s.label}
                >
                  {s.state === 'complete' ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                  {s.label}: {s.state === 'complete' ? 'complete' : 'in progress'}
                </span>
              ))}
            </div>
          )}

          {selectedProject.metric && <div className="pf-metric">{selectedProject.metric}</div>}

          <div className="pf-tags" style={{ margin: '14px 0' }}>
            {selectedProject.tech.map((t) => (
              <span className="pf-tag" key={t}>
                {t}
              </span>
            ))}
          </div>

          <ul className="pf-highlights">
            {selectedProject.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>

          <div className="pf-btn-row">
            <a
              className="pf-btn pf-btn-outline"
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={15} /> View on GitHub
            </a>
          </div>

          <h2 className="pf-section-title" style={{ marginTop: '36px', marginBottom: '14px', fontSize: '1.1rem' }}>
            Screenshots
          </h2>
          <div className="pf-gallery">
  {selectedProject.screenshots?.map((img, index) => (
    <img
      key={index}
      src={img}
      alt={`${selectedProject.title} Screenshot ${index + 1}`}
      className="pf-screenshot"
    />
  ))}
</div>
        </section>
      )}

      <footer className="pf-footer">
  <div className="pf-wrap footer-content">
    <div className="footer-left">
      <h3>V. M. Thirukkumaran</h3>
      <p>AI Developer • Software Engineer</p>
    </div>

    <div className="footer-right">
      <a href="mailto:thirukkumaran2410584@ssn.edu.in">
        📧 Email
      </a>

      <a href="tel:+916374985526">
        📞 +91 63749 85526
      </a>

      <a
        href="https://github.com/thirukkumaran-student"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>

      <a
        href="https://linkedin.com/in/thirukkumaran-vm"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
    </div>
  </div>
</footer>
    </div>
  );
}