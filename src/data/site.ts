// Single source of truth for site content. Edit here; every section reads from this file.
// Items marked TODO need real info before launch.

export const site = {
	name: 'Arshpreet Singh',
	shortName: 'Arshpreet',
	handle: 'ArshpreetS',
	// GitHub heatmap: contributions from all these accounts are added together (first = main).
	githubAccounts: ['ArshpreetS', 'SArshpreetAI'],
	// Hero visuals. Leave empty to use the built-in abstract banner and the initials avatar.
	// Drop files in public/ and set e.g. banner: '/banner.jpg', avatar: '/avatar.jpg'.
	banner: '/banner.gif',
	avatar: '/avatar.jpg',
	// Handwritten note pointing at the avatar (desktop only); links to your email.
	heroNote: 'Hire me',
	// Music widget: your ListenBrainz username (listens are public, no API key needed).
	// Scrobble YouTube Music to ListenBrainz with Web Scrobbler (desktop) or Pano Scrobbler (Android).
	listenbrainz: 'chiefash',
	// Optional link for the Strava heatmap, e.g. 'https://www.strava.com/athletes/12345'.
	strava: '',
	tagline: 'Full-stack engineer. Here to enjoy building and breaking stuff.',
	description:
		'Arshpreet Singh is a full-stack engineer in Delhi, India, building products at Alphanso.AI.',
	location: 'Delhi, India',
	email: 'arshpreets2807@gmail.com',
	// TODO: set the real production URL once deployed (used for sitemap, RSS, OG tags).
	url: 'https://arsh-craft.vercel.app',
	resume: '/resume.pdf', // TODO: add public/resume.pdf
};

// Hero: words that cycle after "I build".
export const roles = ['full-stack apps', 'backend systems', 'web3 experiments', 'things that break'];

// Current status pill in the hero.
export const status = { text: 'Building at Alphanso.AI', href: 'https://alphanso.ai/' };

// About section. Plain strings render as text; objects render as hover-card keywords
// that pop up an image (and link, if href is set).
// TODO: swap the placeholder images in public/hover/ for real ones (same file names, or edit `image`).
// DRAFT copy, written from your GitHub profile. Rewrite in your own voice.
export type Keyword = { text: string; image: string; alt: string; href?: string };
export type Paragraph = (string | Keyword)[];

export const about: Paragraph[] = [
	[
		"Hey, I'm ",
		{ text: 'Arshpreet', image: '/hover/me.svg', alt: 'Photo of Arshpreet' },
		'. I’m a full-stack engineer at ',
		{
			text: 'Alphanso.AI',
			image: '/hover/alphanso.svg',
			alt: 'A look at the product I work on at Alphanso.AI',
			href: 'https://alphanso.ai/',
		},
		', based in ',
		{ text: 'Delhi', image: '/hover/delhi.svg', alt: 'A street in Delhi' },
		'. I like owning a feature end to end, from the database schema to the last pixel.',
	],
	[
		'Lately I’ve been digging into web3 and blockchains, contributing to open source, and slowly winning my fight with frontend. Mostly I’m here to enjoy ',
		{ text: 'building and breaking stuff', image: '/hover/breaking.svg', alt: 'Something mid-way through breaking' },
		'.',
	],
	[
		'Want the formal version? Grab my ',
		{ text: 'resume', image: '/hover/resume.svg', alt: 'Preview of my resume', href: '/resume.pdf' },
		'.',
	],
];

// Tech stack marquee. Keys are simple-icons export names (https://simpleicons.org).
// TODO: confirm this list. It is a guess from your public repos.
export const stack: { label: string; icon: string }[] = [
	{ label: 'TypeScript', icon: 'siTypescript' },
	{ label: 'JavaScript', icon: 'siJavascript' },
	{ label: 'React', icon: 'siReact' },
	{ label: 'Node.js', icon: 'siNodedotjs' },
	{ label: 'Python', icon: 'siPython' },
	{ label: 'Go', icon: 'siGo' },
	{ label: 'Rust', icon: 'siRust' },
	{ label: 'PostgreSQL', icon: 'siPostgresql' },
	{ label: 'Docker', icon: 'siDocker' },
	{ label: 'Kubernetes', icon: 'siKubernetes' },
	{ label: 'Solana', icon: 'siSolana' },
	{ label: 'Astro', icon: 'siAstro' },
	{ label: 'Tailwind CSS', icon: 'siTailwindcss' },
	{ label: 'Git', icon: 'siGit' },
	{ label: 'Linux', icon: 'siLinux' },
];

// Experience timeline, newest first. Entries with highlights or stack get an expandable
// "details" panel; entries without them show just the summary.
export type Job = {
	role: string;
	company: string;
	href?: string;
	start: string;
	end: string; // 'Present' for a current role
	summary: string;
	highlights?: string[];
	stack?: { label: string; icon?: string }[];
};

export const experience: Job[] = [
	{
		role: 'Full-stack engineer',
		company: 'Alphanso.AI',
		href: 'https://alphanso.ai/',
		start: 'TODO start date', // TODO: e.g. 'Jan 2025'
		end: 'Present',
		summary: 'TODO: one line on what you build at Alphanso.AI.',
		// TODO: 2-4 concrete things you shipped, plus the tools you use there.
		highlights: [],
		stack: [],
	},
	// TODO: add earlier roles, internships or education here.
];

// Everyday tools row. Keys are simple-icons export names.
// TODO: confirm. Neovim comes from your kickstart.nvim fork; the rest are guesses.
export const tools: { label: string; icon: string; href: string }[] = [
	{ label: 'Neovim', icon: 'siNeovim', href: 'https://neovim.io' },
	{ label: 'Git', icon: 'siGit', href: 'https://git-scm.com' },
	{ label: 'GitHub', icon: 'siGithub', href: 'https://github.com' },
	{ label: 'Docker', icon: 'siDocker', href: 'https://www.docker.com' },
	{ label: 'Linux', icon: 'siLinux', href: 'https://kernel.org' },
];

// Quote card near the end of the home page. TODO: pick one that's yours.
export const quote = {
	text: 'Talk is cheap. Show me the code.',
	author: 'Linus Torvalds',
};

// /uses page: setup and gear. Empty groups are hidden; an all-empty page shows a "coming soon" note.
export type UseItem = { name: string; note?: string; href?: string };
export const uses: { group: string; items: UseItem[] }[] = [
	{
		group: 'Editor',
		items: [
			{
				name: 'Neovim',
				note: 'Config built on kickstart.nvim.',
				href: 'https://github.com/ArshpreetS/kickstart.nvim',
			},
		],
	},
	{ group: 'Terminal & CLI', items: [] }, // TODO
	{ group: 'Hardware', items: [] }, // TODO
	{ group: 'Apps', items: [] }, // TODO
];

// Bookshelf: shown as 3D books (spine at rest, cover on hover). `cover` is a file in
// src/assets/books/. Spine colours are picked from each cover.
export type Book = {
	title: string;
	author: string;
	year: number;
	cover: string;
	spine: string; // spine background
	ink: string; // spine text colour
	href?: string;
};
export const books: Book[] = [
	{ title: 'And Then There Were None', author: 'Agatha Christie', year: 1939, cover: 'and-then-there-were-none.jpg', spine: '#c1121f', ink: '#f2c14e', href: 'https://openlibrary.org/works/OL471565W' },
	{ title: 'Murder on the Orient Express', author: 'Agatha Christie', year: 1934, cover: 'murder-on-the-orient-express.jpg', spine: '#c8b68f', ink: '#3b3125', href: 'https://openlibrary.org/works/OL471576W' },
	{ title: 'The Murder of Roger Ackroyd', author: 'Agatha Christie', year: 1926, cover: 'the-murder-of-roger-ackroyd.jpg', spine: '#857659', ink: '#f1e9d6', href: 'https://openlibrary.org/works/OL471932W' },
	{ title: 'Death on the Nile', author: 'Agatha Christie', year: 1937, cover: 'death-on-the-nile.jpg', spine: '#9e2a1e', ink: '#f6e7b0', href: 'https://openlibrary.org/works/OL471724W' },
	{ title: 'The A.B.C. Murders', author: 'Agatha Christie', year: 1936, cover: 'the-abc-murders.jpg', spine: '#e0b43a', ink: '#7a1010', href: 'https://openlibrary.org/works/OL471509W' },
	{ title: 'The Mysterious Affair at Styles', author: 'Agatha Christie', year: 1920, cover: 'the-mysterious-affair-at-styles.jpg', spine: '#efeadb', ink: '#111111', href: 'https://openlibrary.org/works/OL472715W' },
	{ title: 'Five Little Pigs', author: 'Agatha Christie', year: 1942, cover: 'five-little-pigs.jpg', spine: '#4a5a4b', ink: '#eef0e6', href: 'https://openlibrary.org/works/OL471666W' },
	{ title: 'Evil Under the Sun', author: 'Agatha Christie', year: 1941, cover: 'evil-under-the-sun.jpg', spine: '#e8a317', ink: '#1d1d1b', href: 'https://openlibrary.org/works/OL472049W' },
];

// /shelf page: books, movies and shows that stuck with you. TODO: fill in.
export type ShelfItem = { title: string; by?: string; note?: string; href?: string };
export const shelf: { group: string; items: ShelfItem[] }[] = [
	{ group: 'Books', items: [] },
	{ group: 'Movies & shows', items: [] },
];

// Testimonials. The section is hidden while this list is empty.
// Only add real quotes from real people, with a link to where they said it.
export type Testimonial = { quote: string; name: string; role?: string; href?: string };
export const testimonials: Testimonial[] = [];

// "More" cards on the home page.
// Link groups near the bottom of the home page.
export const more: { group: string; icon: IconName; items: { title: string; description: string; href: string }[] }[] = [
	{
		group: 'Development',
		icon: 'code',
		items: [{ title: 'Uses', description: 'Editor, terminal, hardware and the apps I reach for daily.', href: '/uses' }],
	},
	{
		group: 'Personal',
		icon: 'user',
		items: [
			{ title: 'Books', description: 'A shelf of Agatha Christie mysteries.', href: '/shelf' },
			{ title: 'Movies & shows', description: 'Stories I keep coming back to.', href: '/shelf' },
		],
	},
];

export type Social = { label: string; href: string; icon: IconName };

export const socials: Social[] = [
	{ label: 'GitHub', href: 'https://github.com/ArshpreetS', icon: 'github' },
	// TODO: confirm which LinkedIn URL is current (README and old portfolio disagree).
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/arshpreet-singh-4310b2204/', icon: 'linkedin' },
	{ label: 'Email', href: `mailto:${site.email}`, icon: 'mail' },
];

export type NavItem = { label: string; href: string; icon: IconName };

export const nav: NavItem[] = [
	{ label: 'Home', href: '/', icon: 'home' },
	{ label: 'Projects', href: '/projects', icon: 'folder' },
	{ label: 'Blog', href: '/blog', icon: 'book' },
	{ label: 'Resume', href: site.resume, icon: 'file' },
	{ label: 'Contact', href: `mailto:${site.email}`, icon: 'mail' },
];

export const footerLinks: { label: string; href: string }[] = [
	{ label: 'Home', href: '/' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Uses', href: '/uses' },
	{ label: 'Shelf', href: '/shelf' },
	{ label: 'Resume', href: site.resume },
	{ label: 'RSS', href: '/rss.xml' },
];

export type IconName =
	| 'home'
	| 'folder'
	| 'book'
	| 'file'
	| 'mail'
	| 'sun'
	| 'moon'
	| 'github'
	| 'linkedin'
	| 'arrow-up-right' | 'user' | 'code' | 'briefcase' | 'quote' | 'wrench' | 'sparkles' | 'calendar' | 'arrow-right' | 'volume' | 'volume-off';
