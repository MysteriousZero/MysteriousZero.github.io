<script lang="ts">
	import { onMount } from 'svelte';

	let scrolled = $state(false);
	let mobileOpen = $state(false);

	onMount(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 24;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	const navLinks = [
		{ label: 'Projects', href: '#projects' },
		{ label: 'Mind', href: '#mind' },
		{ label: 'Members', href: '#members' },
		{ label: 'Principles', href: '#principles' }
	];
</script>

<header class="fixed inset-x-0 top-0 z-50 transition-all duration-300 {scrolled ? 'py-3' : 'py-5'}">
	<div class="mx-auto max-w-6xl px-4 sm:px-6">
		<nav
			aria-label="Primary"
			class="flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 {scrolled
				? 'border-white/10 bg-[#111416]/85 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
				: 'border-white/[0.06] bg-[#111416]/60 backdrop-blur-md'}"
		>
			<!-- Org Brand -->
			<a
				href="#top"
				class="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
			>
				<span
					class="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 font-[family-name:var(--font-mono)] text-xs font-bold text-emerald-400 transition-transform duration-300 group-hover:scale-105"
				>
					MZ
				</span>
				<span class="font-[family-name:var(--font-display)] text-base font-bold tracking-tight">
					MysteriousZero
				</span>
			</a>

			<!-- Desktop Links -->
			<div class="hidden items-center gap-1 md:flex">
				{#each navLinks as item (item.href)}
					<a
						href={item.href}
						class="rounded-lg px-3 py-1.5 text-sm text-zinc-400 transition-colors duration-200 hover:bg-white/[0.05] hover:text-zinc-100"
					>
						{item.label}
					</a>
				{/each}
			</div>

			<!-- Actions -->
			<div class="flex items-center gap-2">
				<a
					href="https://github.com/MysteriousZero"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 transition-all duration-200 hover:border-emerald-400/60 hover:bg-emerald-500/25 hover:text-emerald-200"
				>
					<svg viewBox="0 0 24 24" fill="currentColor" class="h-3.5 w-3.5" aria-hidden="true">
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
						/>
					</svg>
					<span>Organization</span>
				</a>

				<button
					type="button"
					onclick={() => (mobileOpen = !mobileOpen)}
					aria-expanded={mobileOpen}
					aria-label="Toggle navigation menu"
					class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-300 hover:bg-white/5 md:hidden"
				>
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4">
						{#if mobileOpen}
							<path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
						{:else}
							<path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
						{/if}
					</svg>
				</button>
			</div>
		</nav>

		{#if mobileOpen}
			<div
				class="mt-2 rounded-2xl border border-white/10 bg-[#111416]/95 p-3 backdrop-blur-xl md:hidden"
			>
				<div class="flex flex-col gap-1">
					{#each navLinks as item (item.href)}
						<a
							href={item.href}
							onclick={() => (mobileOpen = false)}
							class="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
						>
							{item.label}
						</a>
					{/each}
				</div>
			</div>
		{/if}
	</div>
</header>
