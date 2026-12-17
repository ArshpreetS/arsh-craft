// Single source of truth for site content. Edit here; every section reads from this file.
// Items marked TODO need real info before launch.

export const site = {
	name: 'Arshpreet Singh',
	shortName: 'Arshpreet',
	handle: 'ArshpreetS',
	tagline: 'Full-stack engineer. Here to enjoy building and breaking stuff.',
	description:
		'Arshpreet Singh is a full-stack engineer in Delhi, India, building products at Alphanso.AI.',
	location: 'Delhi, India',
	email: 'arshpreets2807@gmail.com',
	// TODO: set the real production URL once deployed (used for sitemap, RSS, OG tags).
	url: 'https://arsh-craft.vercel.app',
	resume: '/resume.pdf', // TODO: add public/resume.pdf
};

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
	| 'arrow-up-right';
