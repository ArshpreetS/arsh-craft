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
	tagline: 'SDE-2 at Alphanso Wealth. Starting to build in public.',
	description:
		'Arshpreet Singh is an SDE-2 at Alphanso Wealth in Gurgaon, India, starting to build in public.',
	location: 'Gurgaon, India',
	email: 'arshpreets2807@gmail.com',
	// TODO: set the real production URL once deployed (used for sitemap, RSS, OG tags).
	url: 'https://arsh-craft.vercel.app',
	resume: '/resume.pdf', // TODO: add public/resume.pdf
};

// Hero: words that cycle after "I build".
export const roles = ['full-stack apps', 'backend systems', 'web3 experiments', 'things that break'];

// Current status pill in the hero.
export const status = { text: 'Building at Alphanso Wealth', href: 'https://alphanso.ai/' };

// About section. Plain strings render as text; objects render as hover-card keywords
// that pop up an image (and link, if href is set).
// TODO: swap the placeholder images in public/hover/ for real ones (same file names, or edit `image`).
// DRAFT copy, written from your GitHub profile. Rewrite in your own voice.
export type Keyword = { text: string; image: string; alt: string; href?: string };
export type Paragraph = (string | Keyword)[];

export const about: Paragraph[] = [
	[
		"Hey, I'm ",
		{ text: 'Arshpreet', image: '/hover/me.jpg', alt: 'Photo of Arshpreet' },
		'. I’m an SDE-2 at ',
		{
			text: 'Alphanso Wealth',
			image: '/hover/alphanso.svg',
			alt: 'A look at the product I work on at Alphanso Wealth',
			href: 'https://alphanso.ai/',
		},
		', based in ',
		{ text: 'Gurgaon', image: '/hover/gurgaon.svg', alt: 'A street in Gurgaon' },
		'. I like owning a feature end to end, from the database schema to the last pixel.',
	],
	[
		'Most days that means a terminal open in Neovim and a steady trail of blue dots on the heatmap below. Side projects? Plenty of ideas, zero repos (so far), which is why the projects section is ',
		{ text: 'taking pitches', image: '/hover/breaking.svg', alt: 'Something mid-way through breaking', href: '/projects' },
		'. I’ve always meant to build in public and never quite did. This site is me finally starting.',
	],
	[
		'Away from the keyboard I’m usually on a badminton court, out for a ',
		{ text: 'run', image: '/hover/strava-pr.png', alt: 'Strava personal record: half-marathon in 2:21:22, 6:42 per km', href: '#strava' },
		', reading something from the ',
		{ text: 'bookshelf', image: '/hover/books.svg', alt: 'A few books from my shelf', href: '#bookshelf' },
		', or losing a few too many rounds of Valorant.',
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
		role: 'SDE-2',
		company: 'Alphanso Wealth',
		href: 'https://alphanso.ai/',
		start: 'TODO start date', // TODO: e.g. 'Jan 2025'
		end: 'Present',
		summary: 'TODO: one line on what you build at Alphanso Wealth.',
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

// Testimonials. The section is hidden while this list is empty.
// Only add real quotes from real people, with a link to where they said it.
export type Testimonial = { quote: string; name: string; role?: string; href?: string };
export const testimonials: Testimonial[] = [];

// "More" cards on the home page.
// Link groups near the bottom of the home page.
export const more: { group: string; icon: IconName; items: { title: string; description: string; href: string }[] }[] = [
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
	| 'activity'
	| 'github'
	| 'linkedin'
	| 'arrow-up-right' | 'user' | 'code' | 'briefcase' | 'quote' | 'wrench' | 'sparkles' | 'calendar' | 'arrow-right' | 'volume' | 'volume-off';

// "Roll a random idea 🎲" on the projects billboard prefills the input with one of these.
// They're my own prompts to get visitors started, not visitor submissions. Edit freely.
export const ideaPrompts: string[] = [
	'A Chrome extension that hides YouTube Shorts until 9pm',
	'A CLI that writes my standup from yesterday\'s git log',
	'A bot that roasts my Strava pace every Monday',
	'An app that picks which Agatha Christie I should read next',
	'A VS Code extension that hides Twitter when a build is running',
	'A badminton scorekeeper that runs on a smartwatch',
	'A terminal game where you deploy to prod and pray',
	'A browser tab that waters my plants (somehow)',
];
