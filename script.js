document.addEventListener('DOMContentLoaded', () => {

  const $ = id => document.getElementById(id);
  const cvInput = $('cv-input');
  const jobInput = $('job-input');
  const btnAnalizar = $('btn-analizar');
  const btnLimpiar = $('btn-limpiar');
  const btnEjemplo = $('btn-ejemplo');
  const btnNuevo = $('btn-nuevo');
  const resultados = $('resultados');
  const cvCount = $('cv-count');
  const jobCount = $('job-count');
  const uploadZone = $('upload-zone');
  const pdfInput = $('pdf-input');
  const uploadFilename = $('upload-filename');
  const uploadLoader = $('upload-loader');

  if (!cvInput || !btnAnalizar) {
    console.error('AnalizadorCV: elementos no encontrados');
    return;
  }

  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  uploadZone.addEventListener('click', () => pdfInput.click());

  pdfInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    await extraerTextoPDF(file);
    pdfInput.value = '';
  });

  uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('drag-over');
  });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
  uploadZone.addEventListener('drop', async (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') await extraerTextoPDF(file);
  });

  async function extraerTextoPDF(file) {
    uploadFilename.hidden = true;
    uploadLoader.hidden = false;
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let texto = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        texto += content.items.map(item => item.str).join(' ') + '\n';
      }
      texto = texto.replace(/\s+/g, ' ').trim();
      if (!texto) throw new Error('No se pudo extraer texto');
      cvInput.value = texto;
      cvCount.textContent = texto.length + ' caracteres';
      uploadFilename.textContent = file.name;
      uploadFilename.hidden = false;
    } catch (err) {
      alert('Error al leer el PDF: ' + err.message);
    } finally {
      uploadLoader.hidden = true;
    }
  }

  cvInput.addEventListener('input', () => { cvCount.textContent = `${cvInput.value.length} caracteres`; });
  jobInput.addEventListener('input', () => { jobCount.textContent = `${jobInput.value.length} caracteres`; });

  btnLimpiar.addEventListener('click', () => {
    cvInput.value = '';
    cvCount.textContent = '0 caracteres';
    uploadFilename.hidden = true;
    resultados.style.display = 'none';
  });

  const dropdown = $('dropdown');
  const dropdownMenu = $('dropdown-menu');
  const dropdownOpts = document.querySelectorAll('.dropdown-opt');

  const ejemplos = {
    desarrollo: 'Buscamos un Desarrollador Web con experiencia en JavaScript, React y Node.js. Valoramos conocimientos en Python, Docker y bases de datos SQL. Buscamos a alguien con capacidad de trabajo en equipo, proactivo y con ganas de aprender. Responsabilidades: desarrollar y mantener aplicaciones web, colaborar con el equipo de diseño, participar en code reviews.',
    sanidad: 'Hospital público necesita Enfermero/a para incorporación inmediata. Se valorará experiencia mínima de 2 años en unidades de hospitalización, así como formación en urgencias y cuidados críticos. Imprescindible titulación universitaria en Enfermería y colegiación. Ofrecemos contrato indefinido, turnos rotativos de mañana/tarde/noche, formación continua y plan de carrera. Buscamos a alguien empático, responsable, con capacidad de trabajo bajo presión y vocación de servicio.',
    telecomunicaciones: 'Importante operadora de telecomunicaciones busca Ingeniero de Redes para su sede central. Se requiere conocimientos en TCP/IP, VLANs, routing dinámico (OSPF/BGP), firewalls y seguridad periférica. Valoramos experiencia con equipos Cisco/Juniper, certificaciones CCNA/CCNP y conocimientos en virtualización (VMware). Funciones: diseñar y mantener la infraestructura de red, resolver incidencias de alto nivel, elaborar informes de capacidad. Se ofrece salario competitivo y plan de formación.',
    hosteleria: 'Restaurante de alta cocina en centro histórico busca Camarero/a con experiencia mínima de 1 año en sala. Valoramos conocimientos de protocolo y maridaje, nivel de inglés B1 o superior, y disponibilidad para trabajar fines de semana y festivos. Funciones: atención al cliente, servicio de comidas y bebidas, montaje y desmontaje de mesas, apoyo en eventos. Ambiente dinámico, equipo joven, contrato temporal con posibilidad de fijo. Imprescindible residencia cercana.',
    marketing: 'Agencia de marketing digital en crecimiento busca Social Media Manager. Buscamos a alguien con experiencia demostrable en gestión de redes sociales, creación de contenido y community management. Se requiere manejo de Meta Business Suite, Google Analytics, y herramientas de diseño como Canva o Adobe Suite. Valoramos conocimientos en SEP, Google Ads y email marketing. Funciones: planificar calendarios de contenido, analizar métricas, gestionar campañas. Trabajo híbrido, horario flexible.',
    administracion: 'Gestoría integral busca Administrativo/a con experiencia en labores de oficina. Se requiere manejo avanzado de Microsoft Office (Excel, Word, Outlook), conocimientos de contabilidad básica y facturación. Valoramos experiencia con programas de gestión como Sage o ContaSol. Funciones: atención telefónica y presencial, gestión documental, apoyo al departamento fiscal y laboral. Contrato inicial de 6 meses con posibilidad de indefinido. Jornada completa de lunes a viernes.',
    educacion: 'Colegio concertado necesita Profesor/a de Educación Secundaria para el área de Matemáticas y Tecnología. Imprescindible título de Grado en Matemáticas, Ingeniería o similar, más Máster en Formación del Profesorado (CAP). Se valorará experiencia previa en aula y manejo de metodologías activas (ABP, gamificación, aula invertida). Ofrecemos contrato por curso escolar con posibilidad de continuidad, formación pedagógica continua y un entorno de trabajo colaborativo.',
    logistica: 'Empresa de paquetería urgente busca Responsable de Almacén y Logística. Funciones: coordinar la recepción, almacenaje y expedición de mercancías, gestionar el equipo de mozos y carretilleros, supervisar los inventarios y optimizar los flujos de trabajo. Se requiere experiencia en roles similares, conocimientos de WMS y carnet de carretillero. Valoramos formación en Logística y Supply Chain. Contrato indefinido, turno de mañana con posibilidad de rotación.',
    finanzas: 'Consultora financiera incorpora a un/a Asesor/a Financiero/a para su oficina principal. Buscamos profesionales con formación en ADE, Economía o similar, con capacidad analítica y orientación al cliente. Se requiere manejo avanzado de Excel, conocimientos de productos financieros (fondos, planes de pensiones, seguros) y normativa MIFID. Valoramos certificaciones como CFA, EFA o EFPA. Funciones: asesoramiento patrimonial, captación de clientes, seguimiento de carteras.',
    diseno: 'Estudio digital busca Diseñador/a UX/UI con portfolio demostrable. Buscamos a alguien con experiencia en diseño de interfaces web y móviles, manejo de Figma, Sketch o Adobe XD, y conocimientos de prototipado y testeo de usabilidad. Valoramos nociones de HTML/CSS, design systems y metodologías ágiles. Funciones: diseñar flows y wireframes, crear prototipos interactivos, colaborar con desarrollo en la implementación. Contrato freelance con posibilidad de incorporación.',
    comercial: 'Empresa líder en soluciones SaaS busca Comercial / Ejecutivo de Ventas para captación de nuevos clientes. Se requiere experiencia previa en ventas B2B, habilidades de negociación y cierre, y orientación a resultados. Valoramos conocimientos en técnicas de venta consultiva y manejo de CRM como Salesforce o HubSpot. Ofrecemos salario fijo + comisiones sin techo, formación continua y oportunidades de crecimiento. Persona dinámica, persuasiva y con iniciativa.',
    rrhh: 'Consultora de RRHH selecciona para importante cliente un/a Técnico/a de Recursos Humanos. Funciones: gestión integral de nóminas y seguros sociales, contratación, control de absentismo, apoyo en procesos de selección y administración de personal. Se requiere experiencia mínima de 2 años en departamento de RRHH, dominio del convenio colectivo del sector y manejo de software de RRHH (Meta4, Sage o A3NOM). Valoramos formación en Relaciones Laborales o similar. Contrato indefinido.'
  };

  btnEjemplo.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !dropdownMenu.hidden;
    dropdownMenu.hidden = isOpen;
  });

  dropdownOpts.forEach(opt => {
    opt.addEventListener('click', () => {
      const sector = opt.dataset.sector;
      jobInput.value = ejemplos[sector];
      jobCount.textContent = `${jobInput.value.length} caracteres`;
      dropdownMenu.hidden = true;
    });
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) dropdownMenu.hidden = true;
  });

  btnNuevo.addEventListener('click', () => {
    resultados.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btnAnalizar.addEventListener('click', analizarCV);

  const skillsDB = {
    frontend: {
      label: 'Frontend',
      skills: ['html5', 'html', 'css3', 'css', 'javascript', 'ecmascript', 'typescript', 'react', 'vue', 'angular', 'svelte', 'next.js', 'nuxt.js', 'gatsby', 'remix', 'astro', 'solid.js', 'qwik', 'jquery', 'bootstrap', 'tailwind', 'sass', 'scss', 'less', 'stylus', 'webpack', 'vite', 'esbuild', 'rollup', 'parcel', 'redux', 'zustand', 'pinia', 'vuex', 'mobx', 'graphql', 'apollo', 'relay', 'rest api', 'ajax', 'json', 'xml', 'yaml', 'markdown', 'pug', 'handlebars', 'ejs', 'pwa', 'web components', 'shadow dom', 'storybook', 'jest', 'vitest', 'cypress', 'playwright', 'testing library', 'mocha', 'chai', 'enzyme']
    },
    backend: {
      label: 'Backend',
      skills: ['node.js', 'express', 'django', 'flask', 'fastapi', 'spring', 'spring boot', 'laravel', 'symfony', 'codeigniter', 'cakephp', 'ruby on rails', 'rails', 'sinatra', 'asp.net', '.net', '.net core', 'c sharp', 'go', 'golang', 'rust', 'php', 'python', 'java', 'kotlin', 'scala', 'ruby', 'perl', 'haskell', 'elixir', 'phoenix', 'deno', 'bun', 'graphql', 'rest', 'grpc', 'microservices', 'serverless', 'lambda', 'api', 'soap', 'swagger', 'openapi', 'postman']
    },
    database: {
      label: 'Bases de datos',
      skills: ['sql', 'mysql', 'mariadb', 'postgresql', 'postgres', 'sqlite', 'oracle', 'sql server', 'mssql', 'mongodb', 'redis', 'elasticsearch', 'firebase', 'supabase', 'dynamodb', 'cassandra', 'neo4j', 'couchdb', 'influxdb', 'clickhouse', 'snowflake', 'bigquery', 'redshift', 'prisma', 'typeorm', 'sequelize', 'mongoose', 'knex', 'drizzle', 'sqlalchemy', 'hibernate', 'jpa', 'jdbc']
    },
    devops: {
      label: 'DevOps & Cloud',
      skills: ['docker', 'kubernetes', 'openshift', 'aws', 'amazon web services', 'azure', 'gcp', 'google cloud', 'cloud', 'ci/cd', 'jenkins', 'github actions', 'gitlab ci', 'circleci', 'travis', 'teamcity', 'terraform', 'pulumi', 'ansible', 'chef', 'puppet', 'nginx', 'apache', 'caddy', 'linux', 'ubuntu', 'debian', 'centos', 'red hat', 'arch', 'bash', 'shell', 'powershell', 'zsh', 'vagrant', 'prometheus', 'grafana', 'datadog', 'new relic', 'sentry', 'elk', 'logstash', 'kibana', 'sonarqube', 'nexus', 'artifactory']
    },
    mobile: {
      label: 'Móvil',
      skills: ['android', 'kotlin', 'flutter', 'dart', 'react native', 'expo', 'ionic', 'capacitor', 'swift', 'swiftui', 'uikit', 'ios', 'xcode', 'android studio', 'jetpack compose', 'material design', 'cocoapods', 'spm']
    },
    tools: {
      label: 'Herramientas',
      skills: ['git', 'github', 'gitlab', 'bitbucket', 'vscode', 'visual studio code', 'visual studio', 'intellij', 'webstorm', 'eclipse', 'netbeans', 'sublime text', 'vim', 'neovim', 'emacs', 'figma', 'sketch', 'adobe xd', 'photoshop', 'ilustrator', 'canva', 'jira', 'confluence', 'trello', 'notion', 'asana', 'monday', 'clickup', 'slack', 'teams', 'discord', 'npm', 'yarn', 'pnpm', 'homebrew', 'chocolatey', 'gulp', 'grunt', 'make', 'cmake']
    },
    soft: {
      label: 'Soft Skills',
      skills: ['comunicación', 'trabajo en equipo', 'colaboración', 'liderazgo', 'resolución de problemas', 'adaptabilidad', 'flexibilidad', 'creatividad', 'organización', 'gestión del tiempo', 'empatía', 'proactividad', 'negociación', 'pensamiento crítico', 'toma de decisiones', 'autodidacta', 'aprendizaje continuo', 'automotivación', 'orientación a resultados', 'iniciativa', 'responsabilidad', 'puntualidad', 'respeto', 'higiene', 'paciencia', 'tolerancia', 'escucha activa', 'comunicativo', 'lider', 'proactivo', 'creativo', 'organizado', 'adaptable', 'flexible', 'responsable', 'respetuoso', 'puntual', 'higiénico', 'motivado', 'analítico', 'crítico', 'detallista', 'dinámico', 'eficiente', 'emprendedor', 'innovador', 'metódico', 'persistente', 'persuasivo', 'polivalente', 'racional', 'resolutivo', 'sociable', 'versátil']
    }
  };

  const skillAliases = {
    'js': 'javascript',
    'ts': 'typescript',
    'reactjs': 'react',
    'react.js': 'react',
    'vuejs': 'vue',
    'vue.js': 'vue',
    'angularjs': 'angular',
    'angular.js': 'angular',
    'nextjs': 'next.js',
    'nuxtjs': 'nuxt.js',
    'nodejs': 'node.js',
    'node': 'node.js',
    'expressjs': 'express',
    'express.js': 'express',
    'tailwindcss': 'tailwind',
    'postgres': 'postgresql',
    'mongo': 'mongodb',
    'mssql': 'sql server',
    'gcp': 'google cloud',
    'k8s': 'kubernetes',
    'c sharp': 'c#',
    'amazon web services': 'aws',
    'visual studio code': 'vscode',
    'github actions': 'ci/cd',
    'gitlab ci': 'ci/cd'
  };

  const atsChecks = [
    { id: 'email', label: 'Email de contacto', weight: 0.04, check: cv => /\S+@\S+\.\S+/i.test(cv) },
    { id: 'phone', label: 'Teléfono de contacto', weight: 0.04, check: cv => /[\+\d]{7,}/.test(cv.replace(/[\s\-\(\)\.]/g, '')) },
    { id: 'linkedin', label: 'LinkedIn', weight: 0.03, check: cv => /linkedin\.com/i.test(cv) || /linkedin/i.test(cv) },
    { id: 'github', label: 'GitHub / portfolio', weight: 0.03, check: cv => /github\.com/i.test(cv) || /portfolio/i.test(cv) },
    { id: 'location', label: 'Ubicación / residencia', weight: 0.02, check: cv => /\b(en\s|localidad|resido|ubicad[oa]|domicilio|dirección|provincia|ciudad)\b/i.test(cv) },
    { id: 'summary', label: 'Resumen / perfil profesional', weight: 0.04, check: cv => /\b(perfil|resumen|sobre mí|objetivo profesional|acerca de)\b/i.test(cv) },
    { id: 'experience', label: 'Experiencia laboral', weight: 0.06, check: cv => /\b(experiencia|trayectoria|historial laboral|trabaj[ae])\b/i.test(cv) },
    { id: 'education', label: 'Formación académica', weight: 0.05, check: cv => /\b(formación|educación|estudios|titulación|universidad|instituto|colegio|curs[ae])\b/i.test(cv) },
    { id: 'skills', label: 'Sección de habilidades', weight: 0.04, check: cv => /\b(habilidades|skills|competencias|conocimientos|aptitudes)\b/i.test(cv) },
    { id: 'languages', label: 'Idiomas', weight: 0.03, check: cv => /\b(idiomas|idioma|lenguas|inglés|español|francés|alemán|italiano|portugués|nivel)\b/i.test(cv) },
    { id: 'dates', label: 'Fechas en experiencia/educación', weight: 0.04, check: cv => /\b(20\d{2}\s*[-–]\s*|20\d{2}|actualmente|en curso|presente)\b/i.test(cv) },
    { id: 'bullets', label: 'Logros con viñetas', weight: 0.04, check: cv => (cv.match(/[•●◆▶\-]\s/g) || []).length >= 3 },
    { id: 'numbers', label: 'Logros cuantificables', weight: 0.05, check: cv => (cv.match(/\d+/g) || []).length >= 5 },
    { id: 'action_verbs', label: 'Verbos de acción', weight: 0.04, check: cv => /\b(desarroll[ea]|implement[ea]|diseñ[ea]|cre[ea]|gestion[ea]|coordin[ea]|lider[ea]|optimiz[ea]|mejor[ea]|automatic[ea])\b/i.test(cv) },
    { id: 'length', label: 'Longitud adecuada', weight: -0.02, check: cv => cv.length >= 300 && cv.length <= 3000 }
  ];

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function skillInText(skill, text) {
    const escaped = escapeRegex(skill);
    if (skill.includes(' ')) {
      return text.includes(skill);
    }
    try {
      const regex = new RegExp('\\b' + escaped + '\\b', 'i');
      return regex.test(text);
    } catch {
      return text.includes(skill);
    }
  }

  function normalizarTexto(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function detectarContacto(cv) {
    const limpio = cv.replace(/[\s\-\(\)\.]/g, '');
    const hasEmail = /\S+@\S+\.\S+/i.test(cv);
    const hasPhone = /[\+\d]{7,}/.test(limpio);
    const hasLinkedin = /linkedin\.com\/in\//i.test(cv);
    const hasGithub = /github\.com\//i.test(cv);
    return { hasEmail, hasPhone, hasLinkedin, hasGithub };
  }

  function analizarCV() {
    const cv = cvInput.value.trim();
    if (!cv) {
      alert('Pega el contenido de tu CV antes de analizar.');
      return;
    }

    const job = jobInput.value.trim();
    const cvLower = cv.toLowerCase();
    const jobLower = job.toLowerCase();
    const cvNorm = normalizarTexto(cv);
    const jobNorm = job ? normalizarTexto(job) : '';

    const contacto = detectarContacto(cv);
    const atsResult = ejecutarATSChecks(cv);
    const skillsResult = analizarSkills(cvNorm, jobNorm, cvLower, jobLower);
    const matching = analizarMatching(cvLower, jobLower);
    const stats = calcularEstadisticas(cv, skillsResult);

    const atsScore = atsResult.puntuacion;
    const skillsScore = skillsResult.puntuacion;
    const matchScore = matching.puntuacion;

    const pAts = Math.round(Math.min(atsScore, 1) * 100);
    const pSkills = Math.round(Math.min(skillsScore, 1) * 100);
    const pMatch = job ? Math.round(Math.min(matchScore, 1) * 100) : 0;
    const pGeneral = job
      ? Math.round((atsScore * 0.35 + skillsScore * 0.35 + matchScore * 0.3) * 100)
      : Math.round((atsScore * 0.5 + skillsScore * 0.5) * 100);

    const finalScore = Math.min(Math.max(pGeneral, 0), 100);

    mostrarScore(finalScore);
    mostrarBarras(pAts, pSkills, pMatch);
    $('val-ats').textContent = pAts + '%';
    $('val-skills').textContent = pSkills + '%';
    if (job) $('val-matching').textContent = pMatch + '%';

    mostrarATS(atsResult, contacto);
    mostrarSkills(skillsResult, jobNorm);
    mostrarRecomendaciones(atsResult, skillsResult, matching, contacto, job);
    mostrarEstadisticas(stats, contacto, skillsResult);
    if (job) mostrarMatching(matching);

    resultados.style.display = 'block';
    setTimeout(() => resultados.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }

  function ejecutarATSChecks(cv) {
    let score = 0.3;
    const detalles = [];
    atsChecks.forEach(check => {
      const passed = check.check(cv);
      if (passed || check.weight < 0) {
        if (check.weight > 0) score += check.weight;
        if (check.id === 'length') {
          detalles.push({ t: cv.length >= 300 && cv.length <= 3000 ? 'ok' : 'warn', m: check.label + (cv.length >= 300 && cv.length <= 3000 ? ' (' + cv.length + ' caracteres)' : '') });
        } else if (passed) {
          detalles.push({ t: 'ok', m: check.label + ' ✓' });
        }
      } else {
        detalles.push({ t: 'warn', m: 'Falta: ' + check.label });
      }
    });
    return { puntuacion: Math.min(Math.max(score, 0), 1), detalles };
  }

  function analizarSkills(cvNorm, jobNorm, cvLower, jobLower) {
    let score = 0;
    let total = 0;
    const categorias = [];

    Object.entries(skillsDB).forEach(([catKey, cat]) => {
      const presentes = [];
      const ausentes = [];
      const allSkills = cat.skills;

      allSkills.forEach(skill => {
        const baseSkill = skillAliases[skill] || skill;
        const inCV = skillInText(baseSkill, cvNorm) || skillInText(skill, cvLower);
        const inJob = jobNorm && (skillInText(baseSkill, jobNorm) || skillInText(skill, jobLower));
        if (inCV) presentes.push(skill);
        if (inJob && !inCV) ausentes.push(skill);
        if (inCV && inJob) score += 0.03;
        else if (inCV) score += 0.015;
        total++;
      });

      categorias.push({ nombre: cat.label, skills: presentes, ausentes: jobNorm ? ausentes : [] });
    });

    return { puntuacion: Math.min(Math.max(score / (total * 0.02), 0), 1), categorias };
  }

  function analizarMatching(cv, job) {
    if (!job) return { puntuacion: 0, coincidencias: 0, total: 0, palabrasCV: 0, palabrasJob: 0 };

    const cvWords = new Set(cv.split(/\W+/).filter(w => w.length > 2));
    const jobWords = job.split(/\W+/).filter(w => w.length > 2);
    const uniqueJob = [...new Set(jobWords)];
    let matches = 0;
    uniqueJob.forEach(w => { if (cvWords.has(w)) matches++; });
    const ratio = uniqueJob.length > 0 ? matches / uniqueJob.length : 0;

    return {
      puntuacion: Math.min(ratio * 1.3, 1),
      coincidencias: matches,
      total: uniqueJob.length,
      palabrasCV: cvWords.size,
      palabrasJob: uniqueJob.length
    };
  }

  function calcularEstadisticas(cv, skillsResult) {
    const words = cv.split(/\s+/).filter(w => w).length;
    const chars = cv.length;
    const lines = cv.split('\n').filter(l => l.trim()).length;
    const bullets = (cv.match(/[•●◆▶\-]\s/g) || []).length;
    const numbers = (cv.match(/\d+/g) || []).length;
    const emails = cv.match(/\S+@\S+\.\S+/gi);
    const phones = cv.match(/[\+\d]{7,}/);
    const totalSkills = skillsResult.categorias.reduce((s, c) => s + c.skills.length, 0);
    const totalAusentes = skillsResult.categorias.reduce((s, c) => s + c.ausentes.length, 0);

    return { words, chars, lines, bullets, numbers, emails: emails ? emails.length : 0, phones: phones ? phones.length : 0, totalSkills, totalAusentes };
  }

  function mostrarScore(score) {
    const circle = $('score-circle');
    const val = $('score-value');
    const circumference = 2 * Math.PI * 75;
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference - (score / 100) * circumference;
    val.textContent = score;
    if (score >= 70) circle.style.stroke = 'var(--success)';
    else if (score >= 40) circle.style.stroke = 'var(--warning)';
    else circle.style.stroke = 'var(--danger)';
  }

  function mostrarBarras(a, s, m) {
    animar('bar-ats', a);
    animar('bar-skills', s);
    if ($('bar-matching')) animar('bar-matching', m);
  }

  function animar(id, val) {
    const el = $(id);
    if (!el) return;
    el.style.width = '0%';
    setTimeout(() => { el.style.width = val + '%'; }, 200);
  }

  function mostrarATS(atsResult, contacto) {
    const list = $('ats-list');
    const statusOk = atsResult.detalles.filter(d => d.t === 'ok').length;
    const statusWarn = atsResult.detalles.filter(d => d.t === 'warn').length;
    list.innerHTML = `
      <div class="ats-summary">
        <span class="ats-ok">✓ ${statusOk} correctos</span>
        <span class="ats-warn">⚠ ${statusWarn} por mejorar</span>
      </div>
      <div class="ats-contacto">
        ${contacto.hasEmail ? '<span class="contact-tag ok">Email ✓</span>' : '<span class="contact-tag miss">Email ✗</span>'}
        ${contacto.hasPhone ? '<span class="contact-tag ok">Teléfono ✓</span>' : '<span class="contact-tag miss">Teléfono ✗</span>'}
        ${contacto.hasLinkedin ? '<span class="contact-tag ok">LinkedIn ✓</span>' : ''}
        ${contacto.hasGithub ? '<span class="contact-tag ok">GitHub ✓</span>' : ''}
      </div>
      <ul>${atsResult.detalles.map(d => `<li class="${d.t}">${d.m}</li>`).join('')}</ul>`;
  }

  function mostrarSkills(skillsResult, jobNorm) {
    const skillsHTML = skillsResult.categorias.map(cat => {
      if (!cat.skills.length && !cat.ausentes.length) return '';
      const totalSkills = cat.skills.length;
      const matchSkills = jobNorm ? cat.skills.filter(s => skillInText(s, jobNorm)).length : 0;
      return `
        <div class="skill-category">
          <div class="skill-cat-header">
            <strong>${cat.nombre}</strong>
            <span class="skill-count">${totalSkills} ${totalSkills === 1 ? 'habilidad' : 'habilidades'}</span>
          </div>
          ${cat.skills.length ? '<div class="skill-tags">' + cat.skills.sort().map(s => `<span class="skill-tag ${jobNorm && skillInText(s, jobNorm) ? 'match' : ''}">${s}</span>`).join('') + '</div>' : ''}
          ${cat.ausentes.length ? '<div class="skill-missed" style="margin-top:0.5rem;"><span style="font-size:0.75rem;color:var(--danger);">Faltan para la oferta:</span> ' + cat.ausentes.sort().map(s => `<span class="skill-tag miss">${s}</span>`).join('') + '</div>' : ''}
        </div>`;
    }).filter(Boolean).join('');

    $('skills-result').innerHTML = skillsHTML || '<p style="color:var(--text-muted);font-size:0.85rem;">No se detectaron habilidades técnicas.</p>';
  }

  function mostrarMatching(matching) {
    const div = $('matching-result');
    const pct = matching.total > 0 ? Math.round((matching.coincidencias / matching.total) * 100) : 0;
    div.innerHTML = `
      <div class="match-bar-wrap">
        <div class="match-bar"><div class="match-fill" style="width:${pct}%"></div></div>
        <span class="match-pct">${pct}%</span>
      </div>
      <div class="match-stats">
        <span>${matching.coincidencias} de ${matching.total} palabras clave de la oferta encontradas</span>
        <span>Vocabulario CV: ${matching.palabrasCV} términos únicos</span>
      </div>`;

    $('card-matching').style.display = 'block';
  }

  function mostrarRecomendaciones(atsResult, skillsResult, matching, contacto, job) {
    const list = $('recomendaciones-list');
    const recs = [];

    const atsWarns = atsResult.detalles.filter(d => d.t === 'warn');
    atsWarns.forEach(w => {
      if (w.m.includes('Email')) recs.push('Incluye una dirección de email profesional al inicio del CV.');
      if (w.m.includes('Teléfono')) recs.push('Añade tu número de teléfono con prefijo (+34).');
      if (w.m.includes('LinkedIn')) recs.push('Crea y enlaza tu perfil de LinkedIn. Es clave para los reclutadores.');
      if (w.m.includes('GitHub')) recs.push('Comparte enlaces a tu GitHub o portafolio para mostrar tu trabajo.');
      if (w.m.includes('Resumen')) recs.push('Escribe un resumen profesional de 2-3 líneas al inicio del CV.');
      if (w.m.includes('Experiencia')) recs.push('Añade una sección de experiencia laboral con fechas y logros.');
      if (w.m.includes('Formación')) recs.push('Detalla tu formación académica con fechas y titulaciones.');
      if (w.m.includes('Verbos')) recs.push('Usa verbos de acción (desarrollé, implementé, diseñé...) para describir logros.');
      if (w.m.includes('Fechas')) recs.push('Incluye fechas en tu experiencia y formación para mostrar tu trayectoria.');
      if (w.m.includes('números') || w.m.includes('cuantif')) recs.push('Aporta datos concretos: "aumenté ventas un 20%", "gestioné 10 proyectos".');
    });

    const skillCount = skillsResult.categorias.reduce((s, c) => s + c.skills.length, 0);
    if (skillCount < 3) recs.push('Incluye más habilidades técnicas relevantes para el puesto.');
    if (skillCount >= 3 && skillCount < 6) recs.push('Bien por las habilidades técnicas. ¿Puedes añadir más?');
    if (skillCount >= 6) recs.push('Buena variedad de habilidades técnicas.');

    if (contacto.hasEmail && contacto.hasPhone) recs.push('Información de contacto completa. Buen trabajo.');
    if (!contacto.hasPhone) recs.push('Añade tu teléfono de contacto con prefijo.');
    if (!contacto.hasLinkedin) recs.push('Incluye tu perfil de LinkedIn. La mayoría de reclutadores lo usan.');
    if (!contacto.hasGithub) recs.push('Si tienes proyectos, enlaza tu GitHub o portafolio.');

    if (job && matching.total > 0) {
      const pct = Math.round((matching.coincidencias / matching.total) * 100);
      if (pct < 30) recs.push('Adapta tu CV a la oferta: incluye más palabras clave del puesto.');
      else if (pct < 60) recs.push('Tu CV cubre parte de la oferta. Refuerza las palabras clave que faltan.');
      else recs.push('Buen ajuste a la oferta. Asegúrate de destacar esas coincidencias en tu CV.');
    }

    if (!recs.length) recs.push('¡Tu CV tiene buena estructura! Sigue personalizándolo para cada oferta.');

    list.innerHTML = recs.map(r => `<li class="warn">${r}</li>`).join('');
  }

  function mostrarEstadisticas(stats, contacto, skillsResult) {
    const div = $('estadisticas-result');
    div.innerHTML = `
      <div class="stat-line"><span class="label">Palabras totales</span><span class="value">${stats.words}</span></div>
      <div class="stat-line"><span class="label">Caracteres</span><span class="value">${stats.chars}</span></div>
      <div class="stat-line"><span class="label">Líneas de contenido</span><span class="value">${stats.lines}</span></div>
      <div class="stat-line"><span class="label">Viñetas / guiones</span><span class="value">${stats.bullets}</span></div>
      <div class="stat-line"><span class="label">Cifras / números</span><span class="value">${stats.numbers}</span></div>
      <div class="stat-line"><span class="label">Habilidades detectadas</span><span class="value">${stats.totalSkills}</span></div>
      ${stats.totalAusentes > 0 ? `<div class="stat-line"><span class="label">Habilidades de oferta que faltan</span><span class="value" style="color:var(--danger);">${stats.totalAusentes}</span></div>` : ''}
      <div class="stat-line"><span class="label">Email</span><span class="value">${contacto.hasEmail ? '✓' : '✗'}</span></div>
      <div class="stat-line"><span class="label">Teléfono</span><span class="value">${contacto.hasPhone ? '✓' : '✗'}</span></div>
      <div class="stat-line"><span class="label">LinkedIn</span><span class="value">${contacto.hasLinkedin ? '✓' : '✗'}</span></div>
    `;
  }

});
