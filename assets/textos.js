// Textos em inglês dos elementos com data-i (o português fica no index.html)
window.EN = {
  title: 'Jair Antônio dos Santos | Oracle Cloud Engineer and Multicloud Architect',
  desc: 'Portfolio of Jair Antônio dos Santos: more than four decades in IT, from programming to cloud and multicloud architecture, with 35 selected projects.',
  alt: 'Jair Antônio dos Santos with arms crossed, wearing a black polo shirt',
  skip: 'Skip to content', ar: 'Swipe sideways',
  n1: 'Profile', n2: 'Highlights', n3: 'Career', n4: 'Projects', n5: 'Skills', n6: 'Contact',
  h1: 'Technology transformation and business value',
  hm: '1982–2026, Brazil and international experience',
  p1: 'Technology as a catalyst for transformation',
  p2: 'My professional journey began in December 1982 in agribusiness operations. Over more than four decades, I progressed from programming and systems analysis to Oracle engineering, mission-critical operations management, IT leadership, and cloud and multicloud architecture. My work combines technical depth, people management, and accountability for decisions that affect the business.',
  p3: 'My value proposition',
  p4: 'I bring together architecture, data engineering, systems integration, infrastructure, and governance to make complex environments more manageable. I work with business leaders and technical teams to translate requirements into solutions, identify dependencies, guide investments, and establish the foundations for continuity and technological evolution.',
  p5: 'Where my experience adds value',
  p6: 'Modernization of critical environments; ERP transformation; technology migrations and separations; 24/7 service governance; security and recovery; financial efficiency; team leadership and development.',
  i1: 'Scale and results indicators',
  i2: 'Figures are historical, nominal, and self-reported. The Russi Group savings should not be added together.',
  t1: 'Four decades of technological generations',
  t2: 'Technology changes, but the business need remains: ensuring systems support growth, information is reliable, and changes take place with known risks.',
  s1: '35 selected projects',
  s2: 'Choose a sector to see its projects, then open any of them to read the full case study.',
  c1: 'The CONECTA Project on five fronts',
  c2: 'Oracle Fusion transformation at Grupo Pluma Agroavícola, engagement from 2025 to 2026.',
  k1: 'Professional capability matrix',
  k2: 'Education and professional development',
  k3: 'Oracle University, DBA and Oracle tools courses; ITIL Pink Elephant, COBIT, LGPD, TenStep/PMBOK, Scrum, and multicloud bootcamps.',
  f1: 'Talk to Jair',
  f2: 'My commitment is to turn technical knowledge into responsible decisions, sustainable solutions, and the capacity for organizational evolution. My accumulated experience allows me to connect infrastructure, systems, data, and people challenges with a business perspective.',
  f3: 'Copy', f4: 'Name', f5: 'Company', f6: 'Message', f7: 'Open in my email',
  f8: 'Your message opens ready to send in your email app.', f9: 'Back to top',
  d1: 'Previous', d2: 'Next', d3: 'Close'
};

// Conteúdo montado por JavaScript: sempre [português, inglês]
window.UI = {
  periodo: ['Período', 'Period'], funcao: ['Função', 'Role'], stack: ['Tecnologia', 'Technology'],
  ver: ['Ver projeto completo', 'View full project'], proj: ['projetos', 'projects'], de: ['de', 'of'],
  copiado: ['Copiado', 'Copied'], assunto: ['Contato pelo portfólio', 'Portfolio contact'],
  secoes: [['Cenário e desafio de negócio', 'Minha atuação e principais entregas', 'Arquitetura e evolução tecnológica', 'Valor empresarial e vantagem competitiva'],
           ['Business context and challenge', 'My role and key deliverables', 'Architecture and technology evolution', 'Business value and competitive advantage']],
  frente: [['Contexto', 'Minha contribuição', 'Impacto e perspectiva'], ['Context', 'My contribution', 'Impact and outlook']]
};

// n = número do projeto em projetos.js
window.DESTAQUES = [
  { n: 1, t: ['Projeto CONECTA', 'CONECTA Project'], k: ['Escopo', 'Scope'], v: ['Integrações, segurança, FinOps e governança', 'Integrations, security, FinOps, and governance'] },
  { n: 3, t: ['Transformação OCI e contas estratégicas', 'OCI transformation and strategic accounts'], k: ['Contas', 'Accounts'], v: ['Mais de 30, em atendimento estratégico', '30+, strategic support'] },
  { n: 6, t: ['Sistema de gestão de UTI', 'ICU management system'], k: ['Migração', 'Migration'], v: ['Zero downtime, resultado declarado', 'Zero downtime, reported outcome'] },
  { n: 15, t: ['Split tecnológico Bunge → Yara', 'Technology carve-out: Bunge to Yara'], k: ['Escopo', 'Scope'], v: ['139 servidores, 79 TB, 9 ambientes SAP', '139 servers, 79 TB, 9 SAP environments'] },
  { n: 18, t: ['Virada tecnológica e eficiência financeira', 'Technology turnaround and financial efficiency'], k: ['Economia', 'Savings'], v: ['R$ 1,7 milhão em contratos, valor declarado', 'BRL 1.7 million in contracts, as reported'] }
];

window.NUMEROS = [
  [['R$ 4 milhões/ano', 'BRL 4 million/year'], ['Ganhos reportados no planejamento orçamentário do Grupo Russi.', 'Reported gains in Russi Group budget planning.']],
  [['R$ 1,7 milhão', 'BRL 1.7 million'], ['Economia reportada na revisão de contratos do Grupo Russi.', 'Reported savings from Russi Group contract reviews.']],
  [['R$ 740 mil', 'BRL 740,000'], ['Economia reportada na revitalização do datacenter do Grupo Russi.', 'Reported savings from Russi Group data center modernization.']],
  [['139 servidores', '139 servers'], ['E 79 TB no escopo da segregação Bunge/Yara.', 'And 79 TB in the scope of the Bunge/Yara carve-out.']],
  [['30+ contas', '30+ accounts'], ['Atendimento estratégico Oracle Cloud, 2021–2024.', 'Strategic Oracle Cloud account support, 2021–2024.']],
  [['450 milhões/ano', '450 million/year'], ['Transações da Autopass: escala do negócio.', 'Autopass transactions: scale of the business.']],
  [['Zero downtime', 'Zero downtime'], ['Migração hospitalar de UTI, resultado declarado.', 'Hospital ICU migration, reported outcome.']],
  [['15 mil+ pontos', '15,000+ outlets'], ['Escopo de cabeamento AMIL.', 'AMIL cabling scope.']],
  [['40 ambientes', '40 environments'], ['Escopo de administração Oracle na TIVIT.', 'Oracle administration scope at TIVIT.']]
];

window.ERAS = [
  ['1982–1991', ['Cooxupé', 'Cooxupé'], ['Sistemas transacionais, faturamento, abastecimento, classificação ABC.', 'Transactional systems, billing, supply, ABC classification.']],
  ['1991–1997', ['Moinho e Cutrale', 'Moinho and Cutrale'], ['Cliente-servidor, Oracle, automação industrial e qualidade de dados.', 'Client-server, Oracle, industrial automation, and data quality.']],
  ['1997–2007', ['Stefanini, Oracle e Carrefour', 'Stefanini, Oracle, and Carrefour'], ['ERP, banco de dados, internet, rollout internacional e 24x7.', 'ERP, databases, internet, international rollouts, and 24/7 operations.']],
  ['2006–2013', ['Resource, Controlar, Russi, Autopass e TIVIT', 'Resource, Controlar, Russi, Autopass, and TIVIT'], ['Gestão de serviços, governança e transições.', 'Service management, governance, and transitions.']],
  ['2013–2020', ['LinkVoice, ZPM, Hypermarcas', 'LinkVoice, ZPM, Hypermarcas'], ['Datacenters, redes, segregações e modernização ERP.', 'Data centers, networks, carve-outs, and ERP modernization.']],
  ['2020–2024', ['Saúde e Oracle', 'Healthcare and Oracle'], ['Cloud, containers, Multicloud, Exadata e FinOps.', 'Cloud, containers, multicloud, Exadata, and FinOps.']],
  ['2025–2026', ['Ninecon e Pluma', 'Ninecon and Pluma'], ['Transformação Oracle Fusion e ecossistema SaaS/PaaS/IaaS.', 'Oracle Fusion transformation and SaaS/PaaS/IaaS ecosystem.']]
];

window.NOMES_SETOR = {
  agro: ['Agronegócio', 'Agribusiness'], tec: ['Tecnologia', 'Technology'], var: ['Varejo', 'Retail'], sau: ['Saúde', 'Healthcare'],
  ind: ['Indústria', 'Industry'], ser: ['Serviços', 'Services'], edu: ['Ensino e cidade', 'School and city']
};

window.FRENTES = [
  [['Arquitetura regional e continuidade', 'Regional architecture and continuity'],
   ['A transformação envolve Oracle Fusion, OTM, EPM e OIC, com avaliação da migração de regiões dos EUA para o Brasil.', 'The transformation involves Oracle Fusion, OTM, EPM, and OIC, including assessment of a migration from US regions to Brazil.'],
   ['Minha atuação inclui avaliação de conectividade, segurança, capacidade, contingência e dependências entre serviços. O desenho deve distinguir o controle do cliente sobre OCI dos mecanismos de migração oferecidos pela Oracle para SaaS.', 'My work includes assessing connectivity, security, capacity, contingency, and cross-service dependencies. The design must distinguish customer control over OCI from Oracle-provided SaaS migration mechanisms.'],
   ['Decisões mais fundamentadas sobre riscos, localização e continuidade.', 'Better-informed decisions about risk, location, and continuity.']],
  [['Integrações e confiabilidade de dados', 'Integrations and data reliability'],
   ['O ecossistema reúne ERP, logística, planejamento, aplicações fiscais, Salesforce e sistemas legados.', 'The ecosystem brings together ERP, logistics, planning, tax applications, Salesforce, and legacy systems.'],
   ['Analiso falhas REST/SOAP, FBDI, ESS e OIC, elaboro consultas SQL/PLSQL e modelos para rastrear cargas de clientes, fornecedores e itens. A investigação de dependências entre jobs apoia a identificação de execuções sobrepostas e erros de interface.', 'I analyze REST/SOAP, FBDI, ESS, and OIC failures and develop SQL/PLSQL queries and models to trace customer, supplier, and item loads. Investigating job dependencies helps identify overlapping executions and interface errors.'],
   ['Maior visibilidade operacional e condições de reduzir retrabalho.', 'Greater operational visibility and conditions for reducing rework.']],
  [['Governança de ambientes e implantação', 'Environment and implementation governance'],
   ['A evolução entre desenvolvimento, integração, homologação e produção exige coordenação técnica e funcional.', 'Progression from development through integration, acceptance, and production requires technical and functional coordination.'],
   ['Apoio a avaliação de riscos, cronogramas, prontidão, refresh, testes de regressão, cutover, estabilização e decisões Go/No-Go. Produzo documentação e recomendações para equipes multidisciplinares.', 'I support risk, schedule, readiness, refresh, regression testing, cutover, stabilization, and Go/No-Go assessments. I produce documentation and recommendations for cross-functional teams.'],
   ['Mais transparência nas dependências e critérios para decisões de implantação. Marcos futuros permanecem planejamento.', 'Greater transparency of dependencies and criteria for implementation decisions. Future milestones remain plans.']],
  [['Segurança, conectividade e FinOps', 'Security, connectivity, and FinOps'],
   ['As decisões arquiteturais envolvem requisitos de acesso, disponibilidade, consumo e custos.', 'Architectural decisions involve access, availability, consumption, and cost requirements.'],
   ['Avalio alternativas de redes, IAM, SSO, certificados, DNS, dimensionamento OCI/OIC/ATP, TCO e continuidade. A arquitetura hub-and-spoke e conectividade privada são linhas de estudo.', 'I assess network alternatives, IAM, SSO, certificates, DNS, OCI/OIC/ATP sizing, TCO, and continuity. Hub-and-spoke architecture and private connectivity are areas of study.'],
   ['Potencial de racionalização de custos e redução de complexidade, condicionado à aprovação, dimensionamento e validação técnica.', 'Potential to optimize costs and reduce complexity, subject to approval, sizing, and technical validation.']],
  [['Engenharia de conhecimento e legado', 'Knowledge engineering and legacy'],
   ['A autonomia das equipes depende da capacidade de compreender os sistemas e suas integrações.', 'Team autonomy depends on the ability to understand systems and their integrations.'],
   ['Estruturo modelos de dados, procedimentos, pareceres e documentação técnica; compartilho conhecimento com Key Users, BI, Segurança, Redes e FinOps.', 'I develop data models, procedures, technical opinions, and documentation; I share knowledge with key users, BI, Security, Networking, and FinOps teams.'],
   ['Base reutilizável para diagnóstico e evolução do ecossistema.', 'A reusable foundation for diagnosis and ecosystem evolution.']]
];

window.COMPETENCIAS = [
  [['Cloud e Multicloud', 'Cloud and multicloud'], ['OCI, AWS, Azure, GCP, containers, Kubernetes, Terraform; arquitetura e migração.', 'OCI, AWS, Azure, GCP, containers, Kubernetes, Terraform; architecture and migration.']],
  [['Oracle Enterprise', 'Oracle Enterprise'], ['Fusion ERP, EBS, OIC, OTM, EPM, Database, Exadata, ATG, SQL/PLSQL.', 'Fusion ERP, EBS, OIC, OTM, EPM, Database, Exadata, ATG, SQL/PLSQL.']],
  [['Infraestrutura', 'Infrastructure'], ['Datacenter, storage, redes, fibra, telecom, Unix, Linux, Windows, virtualização.', 'Data centers, storage, networking, fiber, telecom, Unix, Linux, Windows, virtualization.']],
  [['Governança', 'Governance'], ['PETI, CAPEX/OPEX, ITIL, COBIT, GMUD, SLA, gestão de riscos e fornecedores.', 'IT strategic planning, CAPEX/OPEX, ITIL, COBIT, change management, SLA, risk and supplier management.']],
  [['Dados e integração', 'Data and integration'], ['Modelagem, qualidade, REST/SOAP, FBDI, ESS, BI, migração e tuning.', 'Modeling, quality, REST/SOAP, FBDI, ESS, BI, migration, and tuning.']],
  [['Liderança', 'Leadership'], ['Coordenação multidisciplinar, gestão executiva, mentoria, negociação e comunicação.', 'Cross-functional coordination, executive management, mentoring, negotiation, and communication.']]
];
