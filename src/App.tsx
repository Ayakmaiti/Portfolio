import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { me, img } from './data/config'
import { projects, categories, skills, certs, type Lang, type Project, tx } from './data/portfolio'
const links=[['about','À propos','About'],['experience','Expériences','Experience'],['projects','Projets','Projects'],['skills','Technologies','Technologies'],['certifications','Certifications','Certifications'],['leadership','Leadership','Leadership'],['contact','Contact','Contact']]
const photo='/images/profile/avatar.webp'
const download=(l:Lang)=>({href:'/documents/cv-'+l+'.pdf',download:'Aya_Kmaiti_CV_'+l.toUpperCase()+'.pdf'})
const categoryIcon:Record<string,string>={ai:'✳',data:'▤',cloud:'☁',software:'⌘',iot:'◎'}
function App(){
 const [lang,setLang]=useState<Lang>(()=>localStorage.getItem('aya-lang')==='en'?'en':'fr')
 const [theme,setTheme]=useState(()=>localStorage.getItem('aya-theme')||'dark')
 const [menu,setMenu]=useState(false),[filter,setFilter]=useState('all'),[query,setQuery]=useState(''),[showAll,setShowAll]=useState(false)
 const [selected,setSelected]=useState<Project|null>(null),[lightbox,setLightbox]=useState<[string,string]|null>(null),[formStatus,setFormStatus]=useState(''),[sending,setSending]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null), reduced=useReducedMotion()
 const t=(fr:string,en:string)=>lang==='fr'?fr:en
 useEffect(()=>{document.documentElement.lang=lang;localStorage.setItem('aya-lang',lang);document.title=t('Aya Kmaiti — Future ingénieure Data Science & IA','Aya Kmaiti — Future Data Science & AI Engineer')},[lang])
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('aya-theme',theme)},[theme])
 useEffect(()=>{if(selected||lightbox)dialog.current?.showModal();else dialog.current?.close()},[selected,lightbox])
 const close=()=>{setSelected(null);setLightbox(null)}
 const filtered=projects.filter(p=>(filter==='all'||p.category===filter)&&[p.title,tx(p.description,lang),...p.stack].join(' ').toLowerCase().includes(query.toLowerCase()))
 const visible=showAll||filter!=='all'||query?filtered:filtered.slice(0,6)
 async function send(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setSending(true);setFormStatus('');const form=e.currentTarget;try{const data=new FormData(form);const body=new URLSearchParams();data.forEach((v,k)=>body.append(k,String(v)));const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()});if(!res.ok)throw Error();setFormStatus(t('Message envoyé. Merci !','Message sent. Thank you!'));form.reset()}catch{setFormStatus(t('Envoi impossible. Contactez-moi par e-mail.','Unable to send. Please contact me by email.'))}finally{setSending(false)}}
 const heading=(eyebrow:string,title:string,desc?:string)=><div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>
 const chips=(stack:string[])=><div className="chips">{stack.map(s=><span key={s}>{s}</span>)}</div>
 const cvButtons=<div className="actions"><a className="button primary" {...download('fr')}>↓ CV français <small>PDF</small></a><a className="button secondary" {...download('en')}>↓ English CV <small>PDF</small></a></div>
 return <>
 <a className="skip" href="#main">{t('Aller au contenu','Skip to content')}</a>
 <header className="topbar"><nav className="nav wrap" aria-label={t('Navigation principale','Main navigation')}><a href="#home" className="brand" onClick={()=>setMenu(false)}><span className="brandmark">AK<span>.</span></span><span>Aya Kmaiti</span></a><div className={'navlinks '+(menu?'mobile-open':'')}>{links.map(([id,fr,en])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{t(fr,en)}</a>)}</div><div className="controls"><a className="nav-cv" href={download(lang).href} target="_blank" rel="noopener noreferrer">
     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg>
     {t('Voir mon CV','View my CV')}
   </a>
   <div className="language-switch" role="group" aria-label={t('Langue','Language')}>
     <button type="button" className={lang==='fr'?'lang-active':''} onClick={()=>setLang('fr')} aria-pressed={lang==='fr'} aria-label="Français">FR</button>
     <button type="button" className={lang==='en'?'lang-active':''} onClick={()=>setLang('en')} aria-pressed={lang==='en'} aria-label="English">EN</button>
   </div><button className="iconbutton" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={t('Changer le thème','Toggle theme')}>{theme==='dark'?'☀':'☾'}</button><button className="iconbutton menu-toggle" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={t('Menu','Menu')}>☰</button></div></nav></header>
 <main id="main">
 <section className="hero wrap" id="home">
 <motion.div initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
 <div className="availability"><span/> {t('Disponible pour un PFE · Février 2027','Open to final-year internships · February 2027')}</div>
 <h1>Aya Kmaiti<span>.</span></h1><p className="role">{t('Future ingénieure Data Science & IA','Future Data Science & AI Engineer')}</p>
 <p className="lead">{t('Je conçois des solutions intelligentes, de la donnée au déploiement. Mon ambition : transformer les idées en applications fiables et utiles.','I design intelligent solutions, from data to deployment. My ambition: turning ideas into reliable, useful applications.')}</p>
 <div className="focus-tags"><span>Generative AI</span><span>RAG</span><span>Machine Learning</span><span>AI Agents</span></div>
 {cvButtons}<div className="hero-links"><a href="#projects">{t('Explorer mes projets','Explore my work')} ↗</a><a href={me.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
 </motion.div>
 <div className="hero-visual"><div className="portrait-frame"><img src={photo} onError={e=>{if(!e.currentTarget.src.endsWith('portrait.jpg')) e.currentTarget.src='/images/profile/portrait.jpg'}} alt={t('Avatar personnalisé d’Aya Kmaiti','Personalized avatar of Aya Kmaiti')}/><div className="portrait-caption"><strong>Aya Kmaiti</strong><span>{t('Casablanca, Maroc','Casablanca, Morocco')}</span></div></div><div className="floating"><span className="pulse"/> <strong>{t('Data → IA → Impact','Data → AI → Impact')}</strong></div></div>
 </section>
 {/* Bande défilante — expertises */}
 <div className="ribbon-section" role="group" aria-label={t("Domaines : Data Science, IA générative, RAG, Machine Learning, agents IA, Cloud Computing","Fields: Data Science, Generative AI, RAG, Machine Learning, AI Agents, Cloud Computing")}>
   <div className="ribbon">
     <div className="ribbon-track" aria-hidden="true">
       {[0, 1].map(copy => (
         <div className="ribbon-group" key={copy}>
           {Array.from({length: 3}, () => [
             "DATA SCIENCE",
             "GENERATIVE AI",
             "RAG",
             "MACHINE LEARNING",
             "AI AGENTS",
             "CLOUD COMPUTING"
           ]).flat().map((skill, index) => (
             <span key={index}>
               {skill}<b className="ribbon-star">✦</b>
             </span>
           ))}
         </div>
       ))}
     </div>
   </div>
 </div>
 <div className="stats wrap"><div><strong>15</strong><span>{t('Projets sélectionnés','Selected projects')}</span></div><div><strong>2</strong><span>{t('Expériences pro','Professional experiences')}</span></div><div><strong>5</strong><span>{t('Certificats','Certificates')}</span></div><div><strong>3</strong><span>{t('Prix & distinctions','Awards')}</span></div></div>
 <section id="about" className="section wrap">{heading(t('MON PARCOURS','MY JOURNEY'),t('Curieuse par nature. Ingénieure par ambition.','Curious by nature. Engineer by ambition.'))}<div className="about-grid"><div className="panel about-text"><p>{t('Élève ingénieure en dernière année à l’Université Mundiapolis, je me spécialise en Data Science et Intelligence Artificielle. Je m’intéresse particulièrement à l’IA générative, aux architectures RAG et à l’intégration de modèles dans des applications concrètes.','A final-year engineering student at Mundiapolis University, specializing in Data Science and Artificial Intelligence. I am particularly interested in generative AI, RAG architectures and integrating models into practical applications.')}</p><p>{t('Mon parcours associe ingénierie logicielle, résolution de problèmes métier et leadership. Je recherche un stage PFE de six mois à partir de février 2027.','My background combines software engineering, business problem-solving and leadership. I am seeking a six-month final-year internship starting February 2027.')}</p><a href="#contact" className="textlink">{t('Échangeons ensemble','Let’s connect')} ↗</a></div><div className="panel timeline"><div><span>2024 — 2027</span><h3>{t('Cycle ingénieur · Data Science & IA','Engineering degree · Data Science & AI')}</h3><p>Université Mundiapolis, Nouaceur</p></div><div><span>2022 — 2024</span><h3>{t('Classes préparatoires intégrées','Integrated preparatory classes')}</h3><p>Université Mundiapolis, Nouaceur</p></div></div></div></section>
 <article className="letter-card">
  <div className="envelope-art" aria-hidden="true">
    <div className="envelope-paper">
      <span>2022 → 2027</span>
    </div>
    <span className="envelope-seal">AK</span>
  </div>

  <div className="letter-copy">
    <h3>
      {t(
        "Une lettre à la Aya de 2022",
        "A letter to my 2022 self"
      )}
    </h3>

    <p>
      {t(
        "De la curiosité à l’ambition, puis de l’ambition à l’action.",
        "From curiosity to ambition, and from ambition to action."
      )}
    </p>

    <details>
      <summary className="textlink">
        {t("Ouvrir la lettre", "Open the letter")}
      </summary>

      <div className="letter-content">
        <p>
          {t(
            "Chère Aya de 2022, tu ne connais pas encore toutes les étapes qui t’attendent. Mais tu apprendras à oser, à construire, à prendre des responsabilités et à transformer tes idées en solutions. Le plus beau n’est pas seulement ce que tu auras accompli, mais la personne que tu seras devenue.",
            "Dear Aya of 2022, you do not yet know every step ahead. But you will learn to dare, build, take responsibility and turn your ideas into solutions. The best part will not only be what you accomplish, but the person you become."
          )}
        </p>
        <span>— Aya, 2026</span>
      </div>
    </details>
  </div>
</article>
 <section id="experience" className="section wrap">{heading(t('EXPÉRIENCE','EXPERIENCE'),t('Des solutions pour des enjeux réels.','Solutions for real-world challenges.'))}<div className="two-grid">{[{company:'Payment Center for Africa',role:t('Développeuse Full Stack · Alternance','Full Stack Developer · Work-study'),date:t('Fév. – juin 2026','Feb. – June 2026'),body:t('Application de gestion des litiges bancaires : cycle des réclamations, workflows, suivi, automatisation des lettres et exports.','Banking disputes application: claim lifecycle, workflows, tracking, automated letters and exports.'),stack:['React','TypeScript','Spring Boot','Oracle','RTK Query']},{company:'NBS Consulting',role:t('Stagiaire Salesforce Developer','Salesforce Developer Intern'),date:t('Juil. – août 2025','July – Aug. 2025'),body:t('Application de gestion du recrutement, objets personnalisés et automatisation des processus.','Recruitment management application, custom objects and process automation.'),stack:['Salesforce','Apex']}].map(x=><article className="panel experience" key={x.company}><div className="meta">{x.date}</div><h3>{x.company}</h3><strong className="accent">{x.role}</strong><p>{x.body}</p>{chips(x.stack)}</article>)}</div></section>
 <section id="projects" className="section wrap">{heading(t('PORTFOLIO TECHNIQUE','TECHNICAL PORTFOLIO'),t('De la recherche à l’application.','From research to application.'),t('Découvrez mes projets en IA, data, cloud et ingénierie logicielle.','Explore my projects in AI, data, cloud and software engineering.'))}<div className="project-controls"><div className="filters">{Object.entries(categories).map(([id,copy])=><button className={filter===id?'active':''} aria-pressed={filter===id} onClick={()=>setFilter(id)} key={id}>{tx(copy,lang)}</button>)}</div><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('Rechercher un projet…','Search projects…')} aria-label={t('Rechercher un projet','Search projects')}/></div><div className="project-grid">{visible.map(p=><article className="panel project" key={p.title}><div className={'project-visual '+p.category}><span>{categoryIcon[p.category]}</span><div>{p.flow?p.flow.slice(0,3).join('  →  '):p.stack.slice(0,3).join(' · ')}</div></div><div className="project-content"><div className="meta">{tx(categories[p.category],lang)} · {tx(p.kind,lang)}</div><h3>{p.title}</h3><p>{tx(p.description,lang)}</p>{chips(p.stack)}<div className="project-actions"><button className="textlink" onClick={()=>setSelected(p)}>{t('Voir le projet','View project')} ↗</button>{p.repo&&<a className="subtle-link" href={p.repo} target="_blank" rel="noreferrer">GitHub ↗</a>}</div></div></article>)}</div>{!visible.length&&<p role="status">{t('Aucun projet ne correspond à votre recherche.','No matching projects.')}</p>}{filter==='all'&&!query&&filtered.length>6&&<div className="center"><button className="button secondary" onClick={()=>setShowAll(!showAll)}>{showAll?t('Voir moins','Show less'):t('Voir les 15 projets','View all 15 projects')} {showAll?'↑':'↓'}</button></div>}</section>
 <section id="skills" className="section wrap">{heading('TECH STACK',t('Mes outils et technologies, des données au logiciel','My tools & technologies, from data to software'),t('Je développe des applications, des systèmes d’intelligence artificielle et des pipelines de données avec ces technologies.','I develop applications, artificial intelligence systems and data pipelines with these technologies.'))}<div className="two-grid">{skills.map(g=><article className="panel skill-group" key={g.title[0]}><h3>{tx(g.title,lang)}</h3><div className="tech-list">{g.items.map(([name,icon])=><div className="tech" key={name}>{icon&&<img loading="lazy" src={'/logos/'+icon+'.svg'} alt="" onError={e=>e.currentTarget.hidden=true}/>}<span>{name}</span></div>)}</div></article>)}</div></section>
 <section id="certifications" className="section wrap">{heading(t('APPRENTISSAGE CONTINU','CONTINUOUS LEARNING'),t('Certifications & formations.','Certificates & training.'),t('Les documents originaux sont consultables directement.','Original documents are available to view directly.'))}<div className="cert-grid">{certs.map(c=><article className="panel cert" key={c.file}><a href={'/certificates/'+c.file} target="_blank" rel="noreferrer" aria-label={c.title}><img src={'/certificates/'+c.thumb} alt={c.title} loading="lazy"/></a><div><span className="meta">{c.date} · {c.issuer}</span><h3>{c.title}</h3><a className="textlink" href={'/certificates/'+c.file} target="_blank" rel="noreferrer">{t('Consulter le certificat','View certificate')} ↗</a>{c.verify&&<a className="subtle-link" href={c.verify} target="_blank" rel="noreferrer">Credly ↗</a>}</div></article>)}</div></section>
 <section id="leadership" className="section wrap">{heading(t('AU-DELÀ DU CODE','BEYOND CODE'),t('Engagement associatif et responsabilités.','Community involvement & responsibilities.'),t('Leadership, collaboration et impact collectif.','Leadership, collaboration and collective impact.'))}<div className="two-grid">{[{title:'AIESEC — National Vice President',body:t('Talent Management & International Exchanges : accompagnement des équipes, développement des talents et suivi de performance.','Talent Management & International Exchanges: team support, talent development and performance tracking.')},{title:'AIESEC — National Team Data Analyst',body:t('Consolidation des données, dashboards et suivi des KPI pour la prise de décision.','Data consolidation, dashboards and KPI monitoring for decision-making.')},{title:'GenTech',body:t('Vice-présidente · Innovation et engagement associatif.','Vice President · Innovation and community involvement.')},{title:'Agile en Med',body:t('Participation à l’organisation des éditions 2024 et 2026.','Contributed to organizing the 2024 and 2026 editions.')}].map(x=><article className="panel leadership" key={x.title}><h3>{x.title}</h3><p>{x.body}</p></article>)}</div><h3 className="subheading">{t('Prix & distinctions','Honors & awards')}</h3><div className="three-grid">{[{rank:'01',name:'Job Dating 2025',award:t('Premier prix','First prize')},{rank:'02',name:'NXP Cup 2025',award:t('Deuxième prix','Second prize')},{rank:'03',name:'Job Dating 2026',award:t('Troisième prix','Third prize')}].map(x=><div className="panel award" key={x.name}><span>{x.rank}</span><div><h3>{x.name}</h3><p>{x.award}</p></div></div>)}</div><h3 className="subheading">{t('En images','In pictures')}</h3><div className="gallery">{img.gallery.map(([src,cap],i)=><button key={src} onClick={()=>setLightbox([src,lang==='fr'?cap:['NXP Cup — 2nd prize, April 2025','Mundiapolis Job Dating — 1st prize, December 2025','Riskpreneurs — Youth Corner, ESCA, May 2025','Techpreneurs — ESCA × AIESEC','Participation certificate','AIESEC — team','AIESEC — team moment','AIESEC — presentation','AIESEC — Opening Day'][i]])}><img src={src} alt={cap} loading="lazy"/><span>{lang==='fr'?cap:['NXP Cup','Job Dating 2025','Riskpreneurs','Techpreneurs','Certificate','AIESEC team','Team moment','Presentation','Opening Day'][i]}</span></button>)}</div></section>
 <section id="contact" className="section wrap">{heading('CONTACT',t('Construisons la suite ensemble.','Let’s build what’s next.'),t('Une opportunité PFE, un projet ou simplement une discussion ?','An internship opportunity, a project or simply a conversation?'))}<div className="contact-grid"><div className="panel contact-info"><h3>Aya Kmaiti</h3><p>{t('Casablanca, Maroc','Casablanca, Morocco')}</p><a href={'mailto:'+me.email}>{me.email}</a><a href={'tel:'+me.phone}>{me.phone}</a>{cvButtons}<div className="qr-group">{[{label:'LinkedIn',url:me.linkedin},{label:'GitHub',url:me.github}].map(x=><a key={x.label} href={x.url} target="_blank" rel="noreferrer"><span className="qr"><QRCodeSVG value={x.url} size={92} marginSize={2}/></span>{x.label} ↗</a>)}</div></div><form className="panel contact-form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={send}><input type="hidden" name="form-name" value="contact"/><label hidden>Bot<input name="bot-field" tabIndex={-1} autoComplete="off"/></label><label>{t('Nom','Name')}<input name="name" required autoComplete="name"/></label><label>{t('Entreprise','Company')}<input name="company" autoComplete="organization"/></label><label>Email<input type="email" name="email" required autoComplete="email"/></label><label>{t('Sujet','Subject')}<input name="subject"/></label><label>Message<textarea name="message" rows={4} required/></label><button type="submit" className="button primary" disabled={sending}>{sending?t('Envoi…','Sending…'):t('Envoyer le message','Send message')} ↗</button><p role="status">{formStatus}</p></form></div></section>
 </main><footer className="wrap footer"><div><strong>Aya Kmaiti.</strong><p>{t('Future ingénieure Data Science & IA','Future Data Science & AI Engineer')}</p></div><p>© {new Date().getFullYear()} Aya Kmaiti</p><a href="#home" className="textlink">{t('Retour en haut','Back to top')} ↑</a></footer>
 <dialog aria-label={selected?.title||lightbox?.[1]||t("Détails","Details")} ref={dialog} onClose={close} onClick={e=>{if(e.target===dialog.current)close()}} className="detail-dialog"><button className="dialog-close iconbutton" onClick={close} aria-label={t('Fermer','Close')}>×</button>{selected&&<><div className="meta">{tx(categories[selected.category],lang)} · {tx(selected.kind,lang)}</div><h2>{selected.title}</h2><p>{tx(selected.details,lang)}</p>{selected.flow&&<div className="flow">{selected.flow.map((s,i)=><span key={s}>{i>0&&<i>→</i>}{s}</span>)}</div>}{chips(selected.stack)}{selected.collaborators&&<p>{t('En collaboration avec','In collaboration with')} {selected.collaborators.map(x=><a key={x.name} className="textlink collaborator" href={x.url} target="_blank" rel="noreferrer">{x.name} ↗</a>)}</p>}{selected.repo&&<a className="button primary" href={selected.repo} target="_blank" rel="noreferrer">GitHub ↗</a>}</>}{lightbox&&<><img className="light-image" src={lightbox[0]} alt={lightbox[1]}/><p>{lightbox[1]}</p></>}</dialog>
 </>
}
export default App
