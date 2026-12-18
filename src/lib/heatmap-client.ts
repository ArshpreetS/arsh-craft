// Browser side of the year heatmaps: one shared tooltip, pop-in animation, and narrow screens
// start scrolled to the latest weeks. Safe to call on every page load; each grid binds once.

function tooltip() {
	let tip = document.getElementById('hm-tip');
	if (!tip) {
		tip = document.createElement('div');
		tip.id = 'hm-tip';
		tip.hidden = true;
		tip.setAttribute('aria-hidden', 'true');
		document.body.append(tip);
	}
	return tip;
}

// Once per session: hide the tooltip on scroll (the element is recreated after navigation).
addEventListener('scroll', () => {
	const tip = document.getElementById('hm-tip');
	if (tip) tip.hidden = true;
}, { passive: true });

export function initHeatmaps() {
	for (const grid of document.querySelectorAll<HTMLElement>('[data-hm-grid]')) {
		if (grid.dataset.bound) continue;
		grid.dataset.bound = '1';

		const scroller = grid.closest<HTMLElement>('[data-hm-scroll]');
		if (scroller) scroller.scrollLeft = scroller.scrollWidth;

		if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
			grid.classList.add('is-pre');
			const io = new IntersectionObserver(
				(entries) => {
					if (!entries.some((e) => e.isIntersecting)) return;
					io.disconnect();
					grid.classList.replace('is-pre', 'is-in');
					// Drop the animation once done so hover scaling works normally.
					setTimeout(() => grid.classList.remove('is-in'), 1400);
				},
				{ threshold: 0.25 },
			);
			io.observe(grid);
		}

		grid.addEventListener('mouseover', (e) => {
			const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-tip]');
			if (!cell) return;
			const tip = tooltip();
			tip.textContent = cell.dataset.tip!;
			tip.hidden = false;
			const r = cell.getBoundingClientRect();
			const w = tip.offsetWidth;
			const x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
			tip.style.transform = `translate(${x}px, ${r.top - tip.offsetHeight - 8}px)`;
		});
		grid.addEventListener('mouseleave', () => (tooltip().hidden = true));
	}
}
