// Service catalogue, from the WLRC services brochure and founder overview.
// Array order is display order; numbering is derived from it, so reordering never leaves stale numbers.
export interface ServiceGroup {
  id: string;
  title: string;
  intro: string;
}

export interface Service {
  slug: string;
  group: ServiceGroup['id'];
  title: string;
  summary: string;
  points: string[];
  /** Data Protection only: how the firm supports each role the DPDP Act recognises. */
  roles?: { role: string; support: string }[];
  approach?: { title: string; detail: string }[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'fintech-privacy',
    title: 'Economic offences, data privacy & fintech',
    intro: 'Our flagship work: financial regulation, the DPDP Act, and representation under special statutes.',
  },
  {
    id: 'digital-platforms',
    title: 'Digital platform services',
    intro: 'Advisory, compliance and legal services for digital platforms, online businesses and technology-driven enterprises.',
  },
  {
    id: 'security-forensics',
    title: 'Security, forensics & special mandates',
    intro: 'Cybersecurity, digital forensics and integrated financial compliance, delivered by the same team.',
  },
  {
    id: 'advocacy',
    title: 'Advocacy, representation & recruitment',
    intro: 'A national advocate network and representation before the agencies that investigate financial crime.',
  },
  {
    id: 'training-entities',
    title: 'Training, foreign entities & documentation',
    intro: 'Capacity building, market entry and the documents a digital business runs on.',
  },
  {
    id: 'specialised',
    title: 'Specialised practice areas',
    intro: 'Practice areas beyond digital platforms, handled with the same standard.',
  },
];

export const services: Service[] = [
  // Economic offences, data privacy & fintech
  {
    slug: 'payments-crypto-fintech-advisory',
    group: 'fintech-privacy',
    title: 'Payments, Crypto & Fintech Regulatory Advisory',
    summary:
      'Actionable compliance roadmaps for payment aggregators, cryptocurrency exchanges, digital lending platforms and fintech innovators navigating India’s dynamic regulatory landscape.',
    points: [
      'Payment Aggregator/Gateway RBI compliance and licensing advisory',
      'Cryptocurrency exchange regulatory compliance: VDA tax, KYC, and AML obligations',
      'Digital lending platform compliance under RBI’s digital lending guidelines',
      'Prepaid Payment Instruments (PPI) licensing and ongoing compliance',
      'NBFC-AA and Account Aggregator framework advisory',
      'Regulatory sandbox applications and innovation-friendly compliance structuring',
    ],
  },
  {
    slug: 'data-protection-dpdp',
    group: 'fintech-privacy',
    title: 'Data Protection & Privacy (DPDP Act, 2023)',
    summary:
      'The Digital Personal Data Protection Act, 2023 places obligations on every business that handles the personal data of people in India, with financial penalties of up to Rs. 250 crore for certain contraventions. We contributed to the drafting of the Act and have trained advocates and law enforcement officers on its practical application, so compliance shows up in how the business operates, not only in policy documents.',
    points: [
      'DPDP Act compliance gap assessment and implementation roadmap development',
      'Privacy notice and consent management framework design and review',
      'Data Protection Impact Assessment (DPIA) and records of processing activities',
      'Data Principal rights management: access, correction, and erasure workflows',
      'Data Fiduciary obligations including incident and breach notification procedures',
      'Cross-border data transfer advisory under the DPDP Act',
    ],
    roles: [
      {
        role: 'Data Fiduciary',
        support:
          'Mapping personal data flows, drafting notices and consent frameworks, setting retention and erasure schedules, preparing privacy policies, establishing breach response and notification procedures, addressing children’s data and verifiable parental consent where applicable, and conducting readiness audits against the Act and Rules.',
      },
      {
        role: 'Significant Data Fiduciary',
        support:
          'Assessing whether the volume and sensitivity of data may place an organisation in this category. Where applicable, supporting Data Protection Impact Assessments, independent data audits, appointment of an India-based Data Protection Officer and reporting to the board.',
      },
      {
        role: 'Data Processor',
        support:
          'Preparing processor agreements that clearly allocate responsibilities, reviewing security safeguards, supporting sub-processor controls and audit readiness for IT, SaaS, cloud, outsourcing and AI businesses.',
      },
      {
        role: 'Data Protection Officer',
        support:
          'Outsourced DPO and DPO support, including privacy governance, grievance handling, regulator liaison, staff training and periodic compliance reporting to management.',
      },
      {
        role: 'Consent Manager',
        support:
          'Advisory for entities developing or operating consent management platforms, including registration with the Board, interoperability, technical and organisational safeguards and applicable fiduciary duties.',
      },
      {
        role: 'Grievance Officer and Data Principal rights',
        support:
          'Designing and operating processes for access, correction, erasure, nomination and grievance redressal within prescribed timelines, supported by response templates, tracking and escalation.',
      },
      {
        role: 'Board, management and legal teams',
        support:
          'Board briefings, leadership workshops, role-based staff training and internal escalation protocols, so that teams are prepared to respond to regulatory queries or a data breach.',
      },
      {
        role: 'Proceedings and enforcement',
        support:
          'Representation before the Data Protection Board of India, the appellate tribunal, High Courts and the Supreme Court, together with breach response and coordination with CERT-In and investigating agencies.',
      },
    ],
    approach: [
      { title: 'Assess', detail: 'Data inventory, gap analysis and risk rating against the Act' },
      { title: 'Design', detail: 'Notices, consent flows, contracts, policies and governance structure' },
      { title: 'Implement', detail: 'Technical safeguards, training, breach procedure and rights handling' },
      { title: 'Sustain', detail: 'Periodic audits, regulatory updates, DPO support and representation' },
    ],
  },
  {
    slug: 'economic-offences-special-laws',
    group: 'fintech-privacy',
    title: 'Economic Offences & Special Laws Advisory',
    summary:
      'Substantial expertise in economic offence laws, advising both complainants and respondents in matters involving financial fraud, money laundering and violations of the special statutes governing financial crime in India.',
    points: [
      'Prevention of Money Laundering Act (PMLA): investigations, attachment, adjudication',
      'Benami Transactions (Prohibition) Act advisory and representation',
      'Foreign Exchange Management Act (FEMA): contraventions and compounding proceedings',
      'Fugitive Economic Offenders Act advisory and representation',
      'Securities fraud, insider trading, and SEBI violations advisory',
    ],
  },

  // Digital platform services
  {
    slug: 'fraud-risk-chargeback-management',
    group: 'digital-platforms',
    title: 'Fraud Risk & Chargeback Management',
    summary:
      'End-to-end fraud risk assessment and chargeback management for payment gateways, e-commerce marketplaces and subscription services: prevention frameworks, dispute workflows and mitigation strategies that minimise financial loss while meeting card network rules and RBI guidelines.',
    points: [
      'Fraud risk assessments and vulnerability mapping for digital transactions',
      'Chargeback dispute management and merchant representation',
      'Development of fraud prevention policies and internal controls',
      'Integration advisory for fraud detection tools and AI-driven monitoring systems',
      'Team training on fraud pattern recognition and operational red flags',
    ],
  },
  {
    slug: 'corporate-fraud-internal-investigation',
    group: 'digital-platforms',
    title: 'Corporate Fraud & Internal Audit Investigation',
    summary:
      'Confidential internal investigations for corporates and digital enterprises into internal fraud, misappropriation, embezzlement and financial irregularities, combining legal acumen with forensic methodology and advice on remedial action, including regulatory reporting and litigation.',
    points: [
      'Confidential internal fraud investigations and forensic accounting review',
      'Employee misconduct and whistleblower complaint handling',
      'Audit trail reconstruction and digital evidence preservation',
      'Regulatory reporting and liaison with enforcement agencies',
      'Board-level advisory on remediation and governance improvements',
    ],
  },
  {
    slug: 'digital-platform-regulatory-compliance',
    group: 'digital-platforms',
    title: 'Legal & Regulatory Compliance for Digital Platforms',
    summary:
      'Comprehensive legal and compliance advisory covering the IT Act, RBI Master Directions, SEBI regulations, PMLA obligations, consumer protection laws and sector-specific frameworks, so that digital operations are fully compliant.',
    points: [
      'Compliance gap analysis and regulatory mapping for digital businesses',
      'Policy and SOP development aligned with applicable laws and regulations',
      'Ongoing regulatory monitoring and update advisory service',
      'Liaison with regulatory bodies including RBI, SEBI, MCA, and MeitY',
      'Legal opinions on emerging digital law and technology questions',
    ],
  },
  {
    slug: 'fiu-ind-registration',
    group: 'digital-platforms',
    title: 'FIU-IND Registration for Digital Platforms',
    summary:
      'FIU-IND registration is mandatory for a wide range of digital financial service providers under the PMLA. We guide platforms through registration, AML/CFT framework development and ongoing compliance, significantly reducing regulatory risk and penalties.',
    points: [
      'End-to-end FIU-IND registration assistance and documentation preparation',
      'AML/CFT policy development and implementation support',
      'Suspicious Transaction Report (STR) and Cash Transaction Report (CTR) guidance',
      'KYC/CDD framework design, review, and implementation advisory',
      'Ongoing compliance monitoring support and regulatory training programmes',
    ],
  },
  {
    slug: 'account-defreeze-assistance',
    group: 'digital-platforms',
    title: 'Account Defreeze Assistance Across India',
    summary:
      'Specialised legal assistance in securing the unfreezing of bank accounts and digital wallets of legitimate businesses and individuals affected by law enforcement actions, court orders or banking institution decisions, in every jurisdiction in India.',
    points: [
      'Representation before courts for urgent account defreeze orders',
      'Liaison with banks, payment aggregators, and financial institutions',
      'Drafting of legal notices and responses to freezing orders',
      'Documentation and compliance assistance to support defreeze applications',
      'Pan-India coverage through our network of 650+ advocates',
    ],
  },
  {
    slug: 'litigation-assistance',
    group: 'digital-platforms',
    title: 'End-to-End Litigation Assistance',
    summary:
      'From the first legal notice to final judgment and enforcement, litigation support for digital platforms across civil, criminal and regulatory matters, with experienced litigators at every level of the Indian judicial system.',
    points: [
      'Civil and commercial litigation including contract disputes and recovery proceedings',
      'Criminal complaints and FIR management relating to cyber fraud and digital crimes',
      'Representation before consumer forums, tribunals, and appellate bodies',
      'Anticipatory bail applications and interim relief proceedings',
      'Execution and enforcement of decrees and court orders',
    ],
  },

  // Security, forensics & special mandates
  {
    slug: 'cybersecurity-audits-advisory',
    group: 'security-forensics',
    title: 'Cybersecurity Audits & Advisory',
    summary:
      'Thorough cybersecurity audits that assess vulnerabilities, evaluate controls and provide remediation roadmaps aligned with Indian regulatory standards and best practice.',
    points: [
      'CERT-In six-hour incident reporting',
      'VAPT advisory',
      'Security gap assessments',
      'ISO 27001 alignment',
      'DPDP technical safeguards',
      'Breach response support',
    ],
  },
  {
    slug: 'digital-forensics',
    group: 'security-forensics',
    title: 'Digital Forensics',
    summary:
      'In-depth analysis and investigation to identify, document and respond to cyber incidents, with a focus on preserving evidence for litigation and enforcement.',
    points: [
      'Collection and preservation of digital evidence',
      'Fraud trail reconstruction',
      'Chain of custody documentation',
      'Forensic reports for police complaints, ED inquiries and civil disputes',
    ],
  },
  {
    slug: 'cyber-financial-crime-prevention',
    group: 'security-forensics',
    title: 'Cyber Financial Crime Prevention',
    summary: 'Protection for businesses against financial fraud, cybercrime and digital threats, before and after an attack.',
    points: [
      'Proactive defence frameworks',
      'Threat assessments',
      'Incident response support for financial cyber attacks',
    ],
  },
  {
    slug: 'cyber-insurance-advisory',
    group: 'security-forensics',
    title: 'Cyber Insurance Advisory',
    summary: 'Advice on cyber insurance so that a business has adequate financial protection against digital threats.',
    points: ['Coverage review', 'Policy selection', 'Claims management', 'Risk quantification'],
  },
  {
    slug: 'chartered-accountant-compliance',
    group: 'security-forensics',
    title: 'Chartered Accountant Integrated Compliance',
    summary: 'Financial audit and tax compliance delivered through the same team as the legal advice.',
    points: [
      'AML and KYC audits',
      'STR and CTR advisory',
      'VDA tax under Sections 115BBH and 194S',
      'NBFC financial compliance reviews',
      'FEMA advisory for cross-border payment businesses',
    ],
  },
  {
    slug: 'loan-recovery-resolution',
    group: 'security-forensics',
    title: 'Loan Recovery & Resolution',
    summary: 'Advisory and dispute resolution for lenders and borrowers, giving both a structured path to resolution.',
    points: ['Loan recovery', 'NPA management', 'Financial restructuring', 'Lender–borrower resolution'],
  },
  {
    slug: 'transactions-special-mandates',
    group: 'security-forensics',
    title: 'Transactions & Special Mandates',
    summary: 'Cyber and regulatory work around deals and sensitive situations.',
    points: [
      'Cyber and regulatory due diligence for mergers and acquisitions',
      'AI and LLM disputes',
      'Digital domain and brand protection matters',
      'Founder and director advisory in sensitive investigations',
    ],
  },

  // Advocacy, representation & recruitment
  {
    slug: 'advocate-network',
    group: 'advocacy',
    title: 'Network of 650+ Advocates: High Courts & Supreme Court',
    summary:
      'One of India’s most extensive curated networks of legal professionals, with specialisations spanning cyber law, financial crimes, corporate law, intellectual property and regulatory matters across every High Court and the Supreme Court of India.',
    points: [
      'Immediate access to specialist advocates in any Indian jurisdiction',
      'Curated matching of client matters to advocates with relevant expertise',
      'Coordinated multi-jurisdictional legal strategy and representation',
      'Senior counsel briefings and Supreme Court appearances',
    ],
  },
  {
    slug: 'enforcement-agency-representation',
    group: 'advocacy',
    title: 'Representation Before Enforcement & Investigative Agencies',
    summary:
      'Expert representation and advisory before India’s key financial crime and enforcement agencies, with substantial experience of agency procedure, preparing submissions and protecting client interests through investigation and adjudication.',
    points: [
      'Enforcement Directorate (ED): PMLA summons, statements, and search proceedings',
      'Central Bureau of Investigation (CBI): investigation liaison and representation',
      'GST Department: audit responses, adjudication, and appellate proceedings',
      'Cyber Crime Cells and Special Task Forces: complaint filing and response management',
      'Income Tax Department: search and seizure, assessment, and appellate representation',
    ],
  },
  {
    slug: 'executive-hiring-assistance',
    group: 'advocacy',
    title: 'Executive Hiring Assistance: Directors & CEO',
    summary:
      'Help for digital platforms and financial service companies in identifying and recruiting qualified Directors and CEOs with verified expertise in regulated digital industries, including compliance governance and digital risk management under RBI, SEBI and MCA regulations.',
    points: [
      'Candidate profiling aligned with regulatory fit and compliance experience',
      'Background verification and reference checks with legal due diligence',
      'Advisory on regulatory pre-approval requirements for key management personnel',
      'Compensation benchmarking and employment term sheet advisory',
    ],
  },

  // Training, foreign entities & documentation
  {
    slug: 'cyber-law-training',
    group: 'training-entities',
    title: 'Cyber Law & Technology Training',
    summary:
      'Structured programmes for legal professionals, corporate teams, law enforcement personnel and technology enthusiasts on cyber law, digital evidence, financial crime patterns and the real-world application of Indian cyber laws, including networking with practitioners and regulators.',
    points: [
      'Comprehensive modules on IT Act, BNS, BNSS, DPDP 2023 and cyber regulations',
      'Real case studies from Indian and international cybercrime investigations',
      'Digital evidence handling and chain of custody for litigation purposes',
      'Networking sessions with advocates, investigators, and industry experts',
      'Certification and continuing legal education (CLE) credit support',
    ],
  },
  {
    slug: 'foreign-entities-india',
    group: 'training-entities',
    title: 'Setting Up Foreign Entities in India',
    summary:
      'End-to-end guidance for international businesses establishing a presence in India: entity structure, regulatory approvals, RBI/FEMA compliance and sector-specific licensing for digital and financial service companies.',
    points: [
      'WOS, branch offices, liaison offices, and JV structuring advisory',
      'FEMA/FDI compliance and Reserve Bank of India approval processes',
      'Sector-specific licensing: payments, fintech, e-commerce, and crypto advisory',
      'Corporate governance, director appointment, and compliance calendar setup',
      'Ongoing post-establishment regulatory advisory and secretarial support',
    ],
  },
  {
    slug: 'legal-documentation',
    group: 'training-entities',
    title: 'Legal Documentation: Policies, Contracts & Agreements',
    summary:
      'Legal documentation for digital platforms and technology enterprises that meets the highest legal standards while staying practical, enforceable and aligned with applicable Indian and international requirements.',
    points: [
      'Terms & Conditions, Privacy Policies, Cookie Policies, and User Agreements',
      'Vendor contracts, SLAs, API agreements, and technology partnership agreements',
      'Indemnification clauses, limitation of liability, and dispute resolution provisions',
      'Employment agreements, NDAs, and independent contractor arrangements',
      'Regulatory policies: AML, KYC, Grievance Redressal, Refund and Cancellation',
    ],
  },

  // Specialised practice areas
  {
    slug: 'intellectual-property',
    group: 'specialised',
    title: 'Intellectual Property: Disputes & Litigation',
    summary:
      'Full-spectrum IP advisory and litigation to protect the creative, technical and commercial assets of individuals and businesses, with particular expertise in digital and technology-related IP matters.',
    points: [
      'Trademark registration, prosecution, opposition, and infringement litigation',
      'Copyright protection for digital content, software, databases, and creative works',
      'Patent filing, prosecution, and infringement advisory',
      'Trade secret protection and non-compete agreement enforcement',
      'Domain name disputes and online IP infringement and takedown proceedings',
    ],
  },
  {
    slug: 'international-compliance',
    group: 'specialised',
    title: 'International Compliance & Cross-Border Advisory',
    summary:
      'Guidance for businesses operating across jurisdictions on cross-border regulatory compliance, international data transfer frameworks and multi-jurisdictional strategy at the intersection of Indian and global law.',
    points: [
      'Cross-border data transfer compliance (GDPR, SCCs, and India DPDP interplay)',
      'International AML/CFT standards and FATF compliance advisory',
      'Treaty-based mutual legal assistance (MLAT) guidance',
      'Jurisdictional risk assessment for global digital businesses',
      'Foreign regulatory filing and international representation advisory',
    ],
  },
  {
    slug: 'matrimonial-disputes',
    group: 'specialised',
    title: 'Matrimonial Disputes: Mediation & Litigation',
    summary:
      'Compassionate yet decisive support for matrimonial disputes: mediation and amicable resolution first, with robust litigation support from advocates who specialise in family and matrimonial law.',
    points: [
      'Divorce petitions (mutual consent and contested) and judicial separation',
      'Child custody, visitation rights, and guardianship proceedings',
      'Maintenance and alimony claims under the Hindu Marriage Act and Special Marriage Act',
      'Domestic violence matters under the Protection of Women from Domestic Violence Act',
      'Mediation and alternative dispute resolution for matrimonial matters',
    ],
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;
const indexOf = new Map(services.map((s, i) => [s.slug, i + 1]));
export const serviceNumber = (slug: string) => indexOf.get(slug)!;
export const servicesInGroup = (group: ServiceGroup['id']) => services.filter((s) => s.group === group);
