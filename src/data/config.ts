// ✏️ FICHIER CENTRAL — modifie ici tes infos, liens et chemins de photos.
export const me = {
  name: 'Aya Kmaiti', title: 'Future Data Science & AI Engineer', city: 'Casablanca, Maroc',
  email: 'A.kmaiti@mundiapolis.ma',
  phone: '+212604509132',
  linkedin: 'https://www.linkedin.com/in/aya-kmaiti/', github: 'https://github.com/Ayakmaiti',
  cv: { fr: '/documents/cv-fr.pdf', en: '/documents/cv-en.pdf' },
}
export const img = {
  hero: '/images/awards/nxp-cup.jpg', nxp: '/images/awards/nxp-cup.jpg', jobdating: '/images/awards/job-dating.jpg',
  gallery: [
    ['/images/awards/nxp-cup.jpg','NXP Cup — 2ème prix, avril 2025'],
    ['/images/awards/job-dating.jpg','Job Dating Mundiapolis — 1er prix, décembre 2025'],
    ['/images/professional/riskpreneurs.jpg','Riskpreneurs — Youth Corner, ESCA, mai 2025'],
    ['/images/professional/techpreneurs.jpg','Techpreneurs — ESCA × AIESEC'],
    ['/images/professional/attestation.jpg','Attestation de participation'],
    ['/images/aiesec/team-group.jpg','AIESEC — équipe'],
    ['/images/aiesec/beach.jpg','AIESEC — moment d’équipe'],
    ['/images/aiesec/talk.jpg','AIESEC — présentation'],
    ['/images/aiesec/opening-day.png','AIESEC — Opening Day'],
  ] as [string,string][],
}
export type Project = { t:string; cat:string; kind:string; d:string; tech:string[]; repo?:string; status:string }
// Seuls les repos fournis dans ton brief sont liés. Détails à vérifier dans chaque README.
export const projects: Project[] = [
 {t:'RAG souverain',cat:'Generative AI & RAG',kind:'Collaboratif',d:'Application RAG (indexation, embeddings, base vectorielle Qdrant).',tech:['Python','Qdrant','Embeddings'],repo:'https://github.com/yassmine-soufary/rag-souverain',status:'À vérifier (README)'},
 {t:'RAG avec citations des sources',cat:'Generative AI & RAG',kind:'Collaboratif',d:'Backend RAG, passages pertinents, réponses citées, refus hors corpus, évaluation.',tech:['Python','RAG','LLM'],repo:'https://github.com/yassmine-soufary/Application-bas-e-sur-RAG',status:'À vérifier (README)'},
 {t:'StudyMate AI',cat:'Generative AI & RAG',kind:'Personnel',d:'Assistant éducatif basé sur les LLM.',tech:['Python','FastAPI','React','Vite'],repo:'https://github.com/Ayakmaiti/StudyMate-AI-chatbot',status:'À vérifier (README)'},
 {t:'Classification d’e-mails & workflows',cat:'NLP',kind:'Académique',d:'Classification, routage automatique, validation humaine des cas sensibles.',tech:['NLP','FastAPI','n8n','PostgreSQL'],status:'Implémenté vs prévu à préciser'},
 {t:'BCG X — Financial Analysis Chatbot',cat:'Machine Learning',kind:'Simulation pro',d:'Simulation professionnelle (pas un stage BCG) : analyse de 10-K/10-Q.',tech:['Python','TF-IDF','Régression logistique'],status:'Simulation'},
 {t:'Breast Cancer ML sur Kubernetes',cat:'Cloud & DevOps',kind:'Académique',d:'Application ML conteneurisée déployée sur Kubernetes.',tech:['Docker','Kubernetes','Minikube','Redis','MinIO'],status:'Technos à vérifier'},
 {t:'Iris ML — Docker & Redis',cat:'Cloud & DevOps',kind:'Académique',d:'Pipeline ML conteneurisé avec Docker Compose et Redis.',tech:['Python','Docker','Redis'],repo:'https://github.com/Ayakmaiti/iris-docker-redis_tp4',status:'Terminé (TP4)'},
 {t:'Business Intelligence',cat:'Data Engineering & BI',kind:'Académique',d:'Chaîne décisionnelle ETL → reporting.',tech:['Pentaho','PostgreSQL','Power BI'],status:'Académique'},
 {t:'Vertical Farming IoT',cat:'IoT & Robotics',kind:'Académique',d:'Supervision d’une ferme verticale.',tech:['React','Express','Prisma','Socket.IO'],status:'Académique'},
 {t:'Fabrication avec Odoo 17',cat:'ERP',kind:'Académique',d:'Gestion de fabrication et modules métier.',tech:['Odoo 17'],status:'Académique'},
 {t:'AWS Cloud Monitoring',cat:'Cloud & DevOps',kind:'Académique',d:'Supervision d’infrastructure.',tech:['AWS EC2','Zabbix','GLPI'],status:'Académique'},
 {t:'NXP Cup — véhicule autonome',cat:'IoT & Robotics',kind:'Collaboratif',d:'Suivi de ligne avec capteur LineScan. 2ème place.',tech:['Embarqué','LineScan'],status:'🥈 2ème prix'},
 {t:'Recrutement Salesforce (NBS Consulting)',cat:'Salesforce',kind:'Professionnel',d:'Application de gestion du recrutement (stage juil.–août 2025).',tech:['Salesforce','Apex'],status:'Stage'},
 {t:'Chargeback — Payment Center for Africa',cat:'Full Stack',kind:'Professionnel',d:'Gestion des litiges bancaires (févr.–juin 2026). Aucune donnée interne exposée.',tech:['React','TypeScript','Spring Boot','Oracle','RTK Query'],status:'Stage'},
]
