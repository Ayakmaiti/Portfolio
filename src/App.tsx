import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { me, img, projects, type Project } from './data/config'

const T = {
 fr:{nav:['Accueil','À propos','Expériences','Projets','Compétences','Leadership','Contact'],tag:'Transformer les idées en solutions intelligentes.',hand:'Curieuse par nature. Ingénieure par ambition.',avail:'Disponible pour un PFE de 6 mois — Février 2027.',cv:'Télécharger mon CV',proj:'Découvrir mes projets',contact:'Me contacter',all:'Tous',let:'Construisons la suite ensemble.'},
 en:{nav:['Home','About','Experience','Projects','Skills','Leadership','Contact'],tag:'Turning ideas into intelligent solutions.',hand:'Curious by nature. Engineer by ambition.',avail:'Available for a 6-month final-year internship — February 2027.',cv:'Download my CV',proj:'See my projects',contact:'Contact me',all:'All',let:"Let's build what's next, together."}}
const ids=['home','about','exp','projects','skills','leadership','contact']
const Reveal=({children}:{children:ReactNode})=><motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.6}}>{children}</motion.div>
const Pol=({src,cap,r}:{src:string;cap:string;r?:number})=><figure className="polaroid" style={{['--r' as string]:`${r??-3}deg`,margin:0}}><img src={src} alt={cap} loading="lazy"/><span>{cap}</span></figure>

function qrDownload(id:string,name:string,type:'svg'|'png'){
 const svg=document.querySelector(`#${id} svg`) as SVGSVGElement; const s=new XMLSerializer().serializeToString(svg)
 const a=document.createElement('a')
 if(type==='svg'){a.href=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));a.download=name+'.svg';a.click();return}
 const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=800;const x=c.getContext('2d')!;x.fillStyle='#fff';x.fillRect(0,0,800,800);x.drawImage(im,0,0,800,800);a.href=c.toDataURL('image/png');a.download=name+'.png';a.click()}
 im.src='data:image/svg+xml;base64,'+btoa(s)}
const QR=({id,label,url}:{id:string;label:string;url:string})=><div className="qr" id={id}>
 <b>{label}</b><div style={{margin:'.6rem 0'}}><QRCodeSVG value={url} size={170} level="H" marginSize={4} bgColor="#fff" fgColor="#14213D"/></div>
 <a href={url} target="_blank" rel="noreferrer" style={{display:'block',fontSize:'.75rem',wordBreak:'break-all'}}>{url}</a>
 <div style={{display:'flex',gap:'.3rem',marginTop:'.6rem',flexWrap:'wrap',justifyContent:'center'}}>
 <button onClick={()=>qrDownload(id,label.toLowerCase(),'png')}>PNG</button><button onClick={()=>qrDownload(id,label.toLowerCase(),'svg')}>SVG</button>
 <button onClick={()=>navigator.clipboard.writeText(url)}>Copier</button></div></div>

function vcard(){const l=['BEGIN:VCARD','VERSION:3.0',`FN:${me.name}`,`TITLE:${me.title}`,`ADR:;;${me.city}`,`URL:${me.linkedin}`,`URL:${me.github}`]
 if(me.email)l.push(`EMAIL:${me.email}`);if(me.phone)l.push(`TEL:${me.phone}`);l.push('END:VCARD')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([l.join('\r\n')],{type:'text/vcard'}));a.download='aya-kmaiti.vcf';a.click()}


const CV=()=><div className="cvp"><div className="noprint" style={{display:'flex',gap:'.6rem',marginBottom:'1rem'}}><a className="btn" href="#home">← Portfolio</a><button className="btn w" onClick={()=>window.print()}>Télécharger en PDF</button></div>
 <header><div><h1>Aya Kmaiti</h1><b>{me.title}</b><p>{me.city} · {me.email} · {me.phone}<br/>{me.linkedin.replace('https://','')} · {me.github.replace('https://','')}</p><p><b>Recherche un PFE de 6 mois — février 2027</b> · GenAI, RAG, Machine Learning, Data Science</p></div>
 <div style={{display:'flex',gap:'.5rem'}}><QRCodeSVG value={me.linkedin} size={70} level="H"/><QRCodeSVG value={me.github} size={70} level="H"/></div></header>
 <h3>Formation</h3><p><b>Cycle ingénieur en informatique — Data Science & IA</b>, Université Mundiapolis (2024–2027)<br/>Classes préparatoires intégrées, Université Mundiapolis (2022–2024)</p>
 <h3>Expériences</h3><p><b>Full Stack Developer — Payment Center for Africa</b> (févr.–juin 2026) : application de gestion des litiges et chargebacks — réclamations, workflows métier, prévention des doublons, génération de lettres, export Excel, aperçu PDF. React, TypeScript, Spring Boot, Oracle, RTK Query.</p>
 <p><b>Salesforce Developer Intern — NBS Consulting</b> (juil.–août 2025) : application de gestion du recrutement. Salesforce, Apex, objets personnalisés.</p>
 <h3>Projets</h3><ul>{projects.filter(p=>p.cat.includes('Generative')||p.cat==='NLP'||p.cat==='Cloud & DevOps').map(p=><li key={p.t}><b>{p.t}</b> — {p.d} <i>({p.tech.join(', ')})</i></li>)}</ul>
 <h3>Compétences</h3><p><b>IA & Data :</b> Python, ML, Deep Learning, NLP, GenAI, RAG, LLM, bases vectorielles · <b>Data/BI :</b> SQL, PostgreSQL, Oracle, ETL, Pentaho, Power BI · <b>Dev :</b> React, TypeScript, Java, Spring Boot, FastAPI, Salesforce, Apex · <b>Cloud :</b> Docker, Kubernetes, AWS, Git, Redis, MinIO</p>
 <h3>Leadership & distinctions</h3><p>AIESEC (2 ans) : National VP Talent Management & International Exchanges ; National Team Data Analyst · GenTech : Vice-présidente · NXP Cup : 2ème place · Job Dating Mundiapolis 2025 : 1er prix</p></div>

export default function App(){
 const [isCv,setIsCv]=useState(location.hash==='#cv')
 useEffect(()=>{const f=()=>{setIsCv(location.hash==='#cv');window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 const [lang,setLang]=useState<'fr'|'en'>('fr'),[dark,setDark]=useState(false),[act,setAct]=useState('home')
 const [cat,setCat]=useState('all'),[q,setQ]=useState(''),[open,setOpen]=useState<Project|null>(null),[lb,setLb]=useState<string|null>(null),[sent,setSent]=useState('')
 const t=T[lang]; const hasMail=!!me.email
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'';document.documentElement.lang=lang},[dark,lang])
 useEffect(()=>{const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&setAct(x.target.id)),{rootMargin:'-40% 0px -55%'});ids.forEach(i=>{const el=document.getElementById(i);el&&o.observe(el)});return()=>o.disconnect()},[])
 const cats=['all',...Array.from(new Set(projects.map(p=>p.cat)))]
 const list=projects.filter(p=>(cat==='all'||p.cat===cat)&&(p.t+p.tech.join(' ')).toLowerCase().includes(q.toLowerCase()))
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget)
  if(!f.get('name')||!/^\S+@\S+\.\S+$/.test(String(f.get('email')))||!f.get('message')){setSent('Champs invalides ❌');return}
  try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(f as unknown as Record<string,string>).toString()});setSent(r.ok?'Merci ! Message envoyé ✅':'Erreur ❌')}catch{setSent('Erreur réseau ❌')}}
 if(isCv)return <CV/>
 return <>
 <nav>{ids.map((i,k)=><a key={i} href={'#'+i} className={act===i?'on':''}>{t.nav[k]}</a>)}<span className="sp"/>
  <a className="btn" href="#cv">CV</a><button onClick={()=>setLang(lang==='fr'?'en':'fr')}>{lang==='fr'?'EN':'FR'}</button><button onClick={()=>setDark(!dark)} aria-label="Thème">{dark?'☀':'☾'}</button></nav>

 <section id="home"><div className="hero"><Reveal><div>
  <p className="hand">{t.hand}</p><h1>Aya<br/>Kmaiti</h1><p style={{fontSize:'1.3rem',fontWeight:600}}>{me.title}</p>
  <p className="quote">« {t.tag} »</p><p><span className="tape">{t.avail}</span></p>
  <div style={{display:'flex',gap:'.6rem',flexWrap:'wrap'}}><a className="btn w" href="#projects">{t.proj}</a><a className="btn" href="#cv">{t.cv}</a><a className="btn" href="#contact">{t.contact}</a></div>
  <p><a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> · <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>{hasMail&&<> · <a href={`mailto:${me.email}`}>Gmail</a></>}</p></div></Reveal>
  <Reveal><div style={{position:'relative'}}><Pol src={img.hero} cap="NXP Cup · 2ème prix ✦" r={3}/><div className="sticker">PFE<br/>02·2027</div></div></Reveal></div></section>
 <div className="marq"><div>{Array(6).fill('GENERATIVE AI ✦ RAG ✦ MACHINE LEARNING ✦ DATA SCIENCE ✦ ').join('')}</div></div>

 <section id="about"><h2>2022 → 2027</h2><Reveal><div className="grid">
  {[['Technology','Développement, Data Science, IA'],['Leadership','Management, responsabilité, accompagnement'],['Innovation','Résoudre des problèmes, créer du concret']].map(([a,b])=><div className="card" key={a}><b>{a}</b><p>{b}</p></div>)}</div>
  <div className="tl">{[['2022','Classes préparatoires intégrées — Mundiapolis'],['2024','Cycle ingénieur, Data Science & IA'],['2025','Stage Salesforce · NXP Cup 🥈'],['2026','Stage Full Stack · Job Dating 🥇'],['2027','PFE — février : la suite ?']].map(([y,x],i)=><motion.div key={y} initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.1}}><span className="xxl" style={{fontSize:'2.4rem'}}>{y}</span><p>{x}</p></motion.div>)}</div></Reveal></section>

 <section id="exp"><h2>{lang==='fr'?'Expériences':'Experience'}</h2><div className="grid">
  <div className="card"><b>Payment Center for Africa — Full Stack Developer</b><p>Févr.–juin 2026 · Gestion des litiges & chargebacks (réclamations, workflows, doublons, lettres, export Excel, aperçu PDF).</p>{['React','TypeScript','Spring Boot','Oracle','REST','RTK Query'].map(x=><span className="chip" key={x}>{x}</span>)}</div>
  <div className="card"><b>NBS Consulting — Salesforce Developer Intern</b><p>Juil.–août 2025 · Application de gestion du recrutement.</p>{['Salesforce','Apex','Objets personnalisés'].map(x=><span className="chip" key={x}>{x}</span>)}</div></div></section>

 <section id="projects"><h2>{lang==='fr'?'Mon laboratoire':'My lab'}</h2>
  <input placeholder="🔍 Rechercher / Search" value={q} onChange={e=>setQ(e.target.value)} style={{marginBottom:'.8rem'}}/>
  <div className="filters">{cats.map(c=><button key={c} className={cat===c?'on':''} onClick={()=>setCat(c)}>{c==='all'?t.all:c}</button>)}</div>
  <div className="grid">{list.map(p=><motion.div layout key={p.t} className="card" onClick={()=>setOpen(p)} style={{cursor:'pointer'}}>
   <small>{p.kind} · {p.cat}</small><h3 style={{margin:'.3rem 0'}}>{p.t}</h3><p>{p.d}</p>{p.tech.map(x=><span className="chip" key={x}>{x}</span>)}</motion.div>)}</div></section>

 <section id="skills"><h2>{lang==='fr'?'Compétences':'Skills'}</h2><div className="grid">
  {Object.entries({'IA & Data Science':'Python, Machine Learning, Deep Learning, NLP, GenAI, RAG, LLM, embeddings, bases vectorielles','Data & BI':'SQL, PostgreSQL, Oracle, ETL, Pentaho, Power BI','Développement':'React, TypeScript, JavaScript, Java, Spring Boot, FastAPI, REST, Salesforce, Apex','Cloud & DevOps':'Docker, Compose, Kubernetes, Minikube, AWS, Git, Redis, MinIO'}).map(([k,v])=><div className="card" key={k}><b>{k}</b><p>{v}</p></div>)}</div>
  <p className="hand">À approfondir : AI Agents · MLOps · industrialisation des solutions IA</p></section>

 <section id="leadership"><h2>Au-delà du code</h2>
  <div style={{display:'grid',gap:'1.5rem',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',marginBottom:'2rem'}}>
   <Pol src={img.nxp} cap="NXP Cup — 2ème place" r={-4}/><Pol src={img.jobdating} cap="Job Dating — 1er prix" r={3}/><Pol src="/images/aiesec/team-group.jpg" cap="AIESEC" r={-2}/></div>
  <div className="grid"><div className="card"><b>AIESEC (2 ans)</b><p>National VP Talent Management & International Exchanges · National Team Data Analyst (KPI, dashboards).</p></div><div className="card"><b>GenTech</b><p>Vice-présidente.</p></div></div>
  <div style={{margin:'2rem 0'}}>{['Analytique','Créative','Autonome','Adaptable','Leadership'].map(w=><span className="xxl" key={w}>{w}.</span>)}</div>
  <p className="hand" style={{fontSize:'2.2rem'}}>Apprendre. Innover. Créer de l’impact.</p>
  <div className="gal">{img.gallery.map(([s,c])=><img key={s} src={s} alt={c} loading="lazy" onClick={()=>setLb(s)}/>)}</div></section>

 <section id="contact"><h2>{t.let}</h2><div className="grid" style={{alignItems:'start'}}><div>
  <p><b>{me.name}</b><br/>{me.title}<br/>{me.city}</p>
  {hasMail?<p><a href={`mailto:${me.email}`}>{me.email}</a></p>:<p className="hand">⚠ e-mail à renseigner dans src/data/config.ts</p>}
  {me.phone?<p><a href={`tel:${me.phone}`}>{me.phone}</a></p>:<p className="hand">⚠ téléphone à renseigner</p>}
  <button onClick={vcard}>Télécharger vCard (.vcf)</button></div>
  <QR id="qr-in" label="LinkedIn" url={me.linkedin}/><QR id="qr-gh" label="GitHub" url={me.github}/></div>
  <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} style={{marginTop:'2rem'}}>
   <input type="hidden" name="form-name" value="contact"/><input name="bot-field" style={{display:'none'}} tabIndex={-1} autoComplete="off"/>
   <input name="name" placeholder="Nom" required/><input name="company" placeholder="Entreprise"/><input name="email" type="email" placeholder="E-mail" required/><input name="subject" placeholder="Sujet"/><textarea name="message" rows={5} placeholder="Message" required/>
   <button className="btn w" type="submit">Envoyer</button><p role="status">{sent}</p></form></section>

 <footer><p><b>Aya Kmaiti — {me.title}</b></p><p><a href={me.linkedin}>LinkedIn</a> | <a href={me.github}>GitHub</a>{hasMail&&<> | <a href={`mailto:${me.email}`}>Gmail</a></>}</p>
  <p className="quote">“The future belongs to those who turn ideas into solutions.”</p><small>Designed & Built with Curiosity, Creativity and Code.</small></footer>

 {open&&<div className="lb" onClick={()=>setOpen(null)}><div className="card" style={{maxWidth:520}} onClick={e=>e.stopPropagation()}>
  <small>{open.kind} · {open.cat}</small><h3>{open.t}</h3><p>{open.d}</p><p><b>Statut :</b> {open.status}</p>{open.tech.map(x=><span className="chip" key={x}>{x}</span>)}
  <p>{open.repo?<a className="btn" href={open.repo} target="_blank" rel="noreferrer">Voir le code</a>:<i>Pas de dépôt public confirmé</i>}</p></div></div>}
 {lb&&<div className="lb" onClick={()=>setLb(null)}><img src={lb} alt="Agrandissement"/></div>}
 </>}
