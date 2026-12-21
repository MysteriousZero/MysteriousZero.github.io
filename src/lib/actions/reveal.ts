import type { Attachment } from 'svelte/attachments';

/**
 * Progressive scroll-reveal attachment.
 * Uses native CSS Scroll-Driven Animations (`animation-timeline: view()`) when supported,
 * falling back to IntersectionObserver on older browsers.
 */
export function reveal(delay = 0): Attachment<HTMLElement> {
	return (node) => {
		if (typeof window === 'undefined') return;

		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) {
			node.setAttribute('data-revealed', 'true');
			return;
		}

		const supportsNative =
			typeof CSS !== 'undefined' &&
			CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

		if (supportsNative) {
			node.classList.add('scroll-reveal');
			return;
		}

		node.classList.add('scroll-reveal-fallback');
		if (delay) {
			node.style.transitionDelay = `${delay}ms`;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.setAttribute('data-revealed', 'true');
						observer.unobserve(node);
					}
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
		);

		observer.observe(node);

		return () => {
			observer.disconnect();
		};
	};
}
