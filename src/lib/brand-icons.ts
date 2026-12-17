// Build-time lookup of simple-icons brand logos. Runs on the server only, so the
// full icon set never reaches the browser.
import * as icons from 'simple-icons';

type SimpleIcon = { path: string; hex: string; title: string };

export type BrandIcon = { path?: string; color: string };

// Very dark brand colours (e.g. Rust #000) vanish in dark mode, so fall back to the text colour.
function brandColor(hex: string) {
	const n = parseInt(hex, 16);
	const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
	return lum < 0.25 ? 'var(--fg)' : `#${hex}`;
}

export function brandIcon(name?: string): BrandIcon {
	const icon = name ? (icons as unknown as Record<string, SimpleIcon>)[name] : undefined;
	return icon ? { path: icon.path, color: brandColor(icon.hex) } : { color: 'var(--fg)' };
}
