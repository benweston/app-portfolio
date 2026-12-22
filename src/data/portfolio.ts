export interface StackItem {
	id: string;
	title: string;
	description: string;
	tags: string[];
}

export interface ProjectItem {
	id: string;
	title: string;
	href: string;
	description: string;
	tags: string[];
}

export interface EducationItem {
	id: string;
	institution: string;
	degree: string;
	date: string;
	current: boolean;
	summary: string;
	tags: string[];
}

export interface ExperienceRole {
	id: string;
	title: string;
	date: string;
	current?: boolean;
	achievements: string[];
	tags: string[];
}

export interface ExperienceOrg {
	id: string;
	name: string;
	meta: string;
	roles: ExperienceRole[];
}

export type SearchCategory = 'Core Stack' | 'Projects' | 'Experience' | 'Education';

export interface SearchEntry {
	id: string;
	route: '/' | '/experience';
	pageLabel: 'Home' | 'Experience';
	category: SearchCategory;
	title: string;
	context: string;
	summary: string;
	tags: string[];
	aliases: string[];
}

export interface PopularTag {
	tag: string;
	count: number;
}

export const STACK_ITEMS: StackItem[] = [
	{
		id: 'stack-go',
		title: 'The Go Programming Language',
		description:
			'Engineering fast, reliable platform services, custom CLI utilities, and cloud automation tooling in Go, favouring simple concurrency, minimal immutable container builds, and predictable production operations.',
		tags: ['Automation', 'CLIs', 'Go', 'Services', 'Tooling'],
	},
	{
		id: 'stack-iac',
		title: 'Infrastructure as Code',
		description:
			'Provisioning modular, repeatable multi-environment cloud infrastructure with Terraform and Terragrunt, enforcing DRY configuration hierarchies, automated drift detection, and remote state management.',
		tags: ['HCL', 'IaC', 'Modules', 'Terraform', 'Terragrunt'],
	},
	{
		id: 'stack-containers',
		title: 'Containers & Orchestration',
		description:
			'Designing and operating resilient, declarative Kubernetes platforms for containerised workloads, focusing on cluster architecture, workload isolation, automated rollouts, and production observability.',
		tags: ['Cloud Native', 'Containers', 'Kubernetes', 'Observability', 'Orchestration'],
	},
	{
		id: 'stack-agentic',
		title: 'Frontier Agentic Engineering',
		description:
			'Pairing agentic development harnesses and frontier models with local OpenCode and Ollama workflows to design complex systems architectures, prototype rapidly, and ship production software.',
		tags: ['Agentic AI', 'Frontier Models', 'Harnesses', 'Ollama', 'OpenCode'],
	},
];

export const PROJECTS: ProjectItem[] = [
	{
		id: 'project-ingotadp',
		title: 'IngotADP',
		href: 'https://github.com/ingotadp',
		description:
			'Open-source, governance-first hub-and-spoke Application Delivery Platform on Google Cloud enforcing keyless Workload Identity Federation, OPA/Rego Policy-as-Code, immutable Go container builds, OpenTelemetry, and TTL-bounded Cloud Run sandboxes.',
		tags: ['Cloud Run', 'Google Cloud', 'OPA & Rego', 'OpenTelemetry', 'Terraform'],
	},
	{
		id: 'project-system-health-checks',
		title: 'System Health Checks',
		href: 'https://github.com/benweston/system-health-checks',
		description:
			'Automated bare-metal diagnostic shell scripts and agentic forensic playbooks capturing kernel, firmware, PCIe, NVIDIA GPU, and NVMe RAID1 telemetry into immutable reports.',
		tags: ['Bash & Shell', 'Diagnostics', 'Forensics', 'ShellCheck', 'Telemetry'],
	},
	{
		id: 'project-portfolio',
		title: 'Personal Portfolio',
		href: 'https://github.com/benweston/app-portfolio',
		description:
			"Zero-JS static portfolio engineered with Astro, deployed globally across Google Cloud's Edge CDN via Firebase Multisite with automated trunk-based CI/CD.",
		tags: ['Astro', 'Edge CDN', 'Firebase Hosting', 'GitHub Actions', 'Google Cloud'],
	},
];

export const EDUCATION: EducationItem = {
	id: 'education-keele',
	institution: 'Keele University',
	degree: 'Master of Science (MSc), Computer Science',
	date: 'Apr 2025 – Jun 2027',
	current: true,
	summary:
		'Postgraduate Computer Science studies at Keele University, building IngotADP on Google Cloud alongside core software engineering, data analytics, databases, and security modules.',
	tags: [
		'Advanced Programming Techniques',
		'Design and Programming',
		'Fundamentals of Computer Science',
		'MSc Project',
		'MSc Project Literature Review and Problem Formulation',
		'Research and Consultancy Skills',
		'Software Engineering with Group Project',
		'Statistical Data Analytics and Databases',
		'User Interaction Design',
		'Web Technologies and Security',
	],
};

export const EXPERIENCE_ORGS: ExperienceOrg[] = [
	{
		id: 'org-springer-nature',
		name: 'Springer Nature',
		meta: 'Full-time · London, England, United Kingdom',
		roles: [
			{
				id: 'role-platform-engineer',
				title: 'Platform Engineer',
				date: 'Aug 2026 – Present',
				current: true,
				achievements: [
					'Design, build and maintain internal developer platforms (IDPs) and self-service toolchains to let development teams ship code faster and more safely.',
					'Architected and delivered a cloud-native data archival platform on Google Cloud (Cloud Storage, BigQuery, and a containerised Flask API), replacing legacy datacentre VM and spreadsheet lookups with instant, zero-extraction file retrieval by ID.',
				],
				tags: ['Go', 'Google Cloud', 'Kubernetes', 'Terraform', 'Terragrunt'],
			},
			{
				id: 'role-cloud-engineer',
				title: 'Cloud Engineer',
				date: 'Feb 2024 – Aug 2026 · 2 yrs 7 mos',
				achievements: [
					'Provide operations, deployment support, and consultancy services for production systems running on Google Cloud.',
					'Engineered and sustained highly available, large-scale production environments on Google Cloud, actively modernising legacy infrastructure components to reduce operational friction.',
				],
				tags: ['Automation', 'Bash & Shell', 'Cloud Operations', 'Google Cloud', 'Terraform'],
			},
			{
				id: 'role-devops-engineer',
				title: 'DevOps Engineer',
				date: 'Apr 2019 – Feb 2024 · 4 yrs 11 mos',
				achievements: [
					'Operational & optimisation support for CI/CD pipelines using Jenkins and AWS.',
					'Reduced OPEX by $30,000+ by leveraging AWS Trusted Advisor.',
				],
				tags: ['AWS', 'CI/CD Pipelines', 'Cost Optimisation', 'Jenkins', 'Terraform'],
			},
			{
				id: 'role-senior-platform-support',
				title: 'Senior Platform Support Engineer',
				date: 'Mar 2016 – Apr 2019 · 3 yrs 2 mos',
				achievements: [
					'Led a two-person engineering team, delivering infrastructure and development support.',
					'Developed a self-service web portal using Jira Service Desk, enabling thousands of staff to access critical services autonomously.',
				],
				tags: [
					'Jira Service Desk',
					'Linux Administration',
					'Platform Support',
					'Self-Service Portals',
					'Team Leadership',
				],
			},
			{
				id: 'role-head-service-delivery',
				title: 'Head of Service Delivery and Workflow Support',
				date: 'May 2014 – Mar 2016 · 1 yr 11 mos',
				achievements: [
					'Led and managed a global team of ~14 engineers, including Technical Support Engineers and Senior Software Development Tech Leads, delivering software development and technical support services.',
					'Implemented structured release planning methodologies, enabling the successful delivery of ~48 major software releases in two years.',
				],
				tags: [
					'Operations Leadership',
					'Oracle Database 11g',
					'Release Management',
					'Service Delivery',
					'SQL',
				],
			},
		],
	},
	{
		id: 'org-biomed-central',
		name: 'BioMed Central',
		meta: 'Full-time · London, England, United Kingdom',
		roles: [
			{
				id: 'role-tech-support-lead',
				title: 'Technical Support Lead',
				date: 'Oct 2012 – May 2014 · 1 yr 8 mos',
				achievements: [
					'Led a team of two Technical Support Engineers, managing 1st/2nd line support for a diverse portfolio of frontend web and backend database applications, ensuring strict SLA compliance.',
					'Recognised with the prestigious Staff Excellence Award in IT (2013) for outstanding contributions to technical support and service delivery.',
				],
				tags: [
					'Oracle Database 11g',
					'Service Delivery',
					'SLA Compliance',
					'SQL',
					'Technical Leadership',
				],
			},
			{
				id: 'role-tech-support-engineer',
				title: 'Technical Support Engineer',
				date: 'Oct 2008 – Oct 2012 · 4 yrs 1 mo',
				achievements: [
					"Delivered business-critical 1st line technical support for ~250 staff, maintaining uptime and performance across BioMed Central's frontend web and backend database applications.",
					"Designed and implemented BioMed Central's first incident management system using Jira, streamlining support operations and efficiently handling 40,000+ support requests.",
				],
				tags: [
					'Application Operations',
					'Incident Management',
					'Jira',
					'Oracle Database 11g',
					'SQL',
				],
			},
		],
	},
];

const TAG_ALIASES: Record<string, string[]> = {
	Go: ['golang'],
	Terraform: ['tf', 'iac', 'hcl', 'infrastructure as code'],
	Terragrunt: ['tg', 'iac', 'hcl', 'dry'],
	Kubernetes: ['k8s', 'kube', 'gke', 'containers'],
	'Google Cloud': ['cloud', 'google', 'bigquery', 'cloud storage', 'gke'],
	'Cloud Run': ['serverless', 'containers', 'google cloud'],
	'Bash & Shell': ['bash', 'shell', 'sh', 'scripting', 'linux'],
	'CI/CD Pipelines': ['cicd', 'ci', 'cd', 'pipelines', 'deployments'],
	'GitHub Actions': ['cicd', 'ci', 'cd', 'workflows'],
	'Agentic AI': ['ai', 'llm', 'agents', 'agentic'],
	'Frontier Models': ['llm', 'ai', 'models'],
	OpenTelemetry: ['otel', 'observability', 'tracing', 'metrics'],
	'OPA & Rego': ['opa', 'rego', 'policy as code', 'governance'],
	'Oracle Database 11g': ['oracle', 'database', 'db', 'rdbms'],
	SQL: ['database', 'queries', 'db'],
	'Jira Service Desk': ['jira', 'itsm', 'service desk'],
	'Linux Administration': ['linux', 'ubuntu', 'sysadmin'],
};

function deriveAliases(tags: string[]): string[] {
	const set = new Set<string>();
	for (const tag of tags) {
		for (const alias of TAG_ALIASES[tag] ?? []) {
			set.add(alias);
		}
	}
	return [...set];
}

export function getSearchIndex(): SearchEntry[] {
	const entries: SearchEntry[] = [];

	for (const item of STACK_ITEMS) {
		entries.push({
			id: item.id,
			route: '/',
			pageLabel: 'Home',
			category: 'Core Stack',
			title: item.title,
			context: 'Core Engineering Stack',
			summary: item.description,
			tags: item.tags,
			aliases: deriveAliases(item.tags),
		});
	}

	for (const project of PROJECTS) {
		entries.push({
			id: project.id,
			route: '/',
			pageLabel: 'Home',
			category: 'Projects',
			title: project.title,
			context: 'Featured Project',
			summary: project.description,
			tags: project.tags,
			aliases: deriveAliases(project.tags),
		});
	}

	for (const org of EXPERIENCE_ORGS) {
		for (const role of org.roles) {
			entries.push({
				id: role.id,
				route: '/experience',
				pageLabel: 'Experience',
				category: 'Experience',
				title: role.title,
				context: `${org.name} · ${role.date}`,
				summary: role.achievements.join(' '),
				tags: role.tags,
				aliases: [...deriveAliases(role.tags), org.name.toLowerCase()],
			});
		}
	}

	entries.push({
		id: EDUCATION.id,
		route: '/experience',
		pageLabel: 'Experience',
		category: 'Education',
		title: `${EDUCATION.institution}: ${EDUCATION.degree}`,
		context: EDUCATION.date,
		summary: EDUCATION.summary,
		tags: EDUCATION.tags,
		aliases: ['msc', 'masters', 'computer science', 'university', 'ingotadp'],
	});

	return entries;
}

const FEATURED_TAG_ORDER = [
	'Terraform',
	'Google Cloud',
	'Go',
	'Kubernetes',
	'Terragrunt',
	'Automation',
	'Bash & Shell',
	'Cloud Run',
	'Agentic AI',
	'CI/CD Pipelines',
	'SQL',
];

export function getPopularTags(limit = 10): PopularTag[] {
	const counts = new Map<string, number>();
	for (const entry of getSearchIndex()) {
		for (const tag of entry.tags) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}

	const featuredSet = new Set(FEATURED_TAG_ORDER);
	const ranked = [...counts.entries()]
		.filter(([tag, count]) => count >= 2 || featuredSet.has(tag))
		.sort((a, b) => {
			const idxA = FEATURED_TAG_ORDER.indexOf(a[0]);
			const idxB = FEATURED_TAG_ORDER.indexOf(b[0]);
			if (idxA !== -1 && idxB !== -1) return idxA - idxB;
			if (idxA !== -1) return -1;
			if (idxB !== -1) return 1;
			if (b[1] !== a[1]) return b[1] - a[1];
			return a[0].localeCompare(b[0]);
		});

	return ranked.slice(0, limit).map(([tag, count]) => ({ tag, count }));
}
