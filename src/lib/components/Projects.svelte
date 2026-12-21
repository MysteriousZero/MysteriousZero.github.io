<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';

	type Category = 'all' | 'desktop' | 'backend' | 'web';

	interface RepoCard {
		name: string;
		category: Exclude<Category, 'all'>;
		language: string;
		langColor: string;
		badge: string;
		description: string;
		highlights: string[];
		url: string;
		featured?: boolean;
	}

	const repos: RepoCard[] = [
		{
			name: 'Mind',
			category: 'desktop',
			language: 'Rust',
			langColor: 'bg-orange-400',
			badge: 'Flagship Project',
			description:
				'A lean, local-first desktop database client built with Rust, GTK4, and GtkSourceView 5 for SQLite, PostgreSQL, MySQL, and MongoDB.',
			highlights: ['Interactive ERD', 'Dialect Lexers', 'OS Keyring + rustls'],
			url: 'https://github.com/MysteriousZero/Mind',
			featured: true
		},
		{
			name: 'Auth-Haven',
			category: 'backend',
			language: 'Go',
			langColor: 'bg-cyan-400',
			badge: 'Identity Service',
			description:
				'Multi-tenant authentication and authorization service in Go with HTTP/gRPC APIs, PostgreSQL, Redis, JWT sessions, MFA, RBAC, and audit logging.',
			highlights: ['HTTP + gRPC', 'MFA & RBAC', 'Audit Logging'],
			url: 'https://github.com/MysteriousZero/Auth-Haven'
		},
		{
			name: 'todoAPI',
			category: 'backend',
			language: 'Java',
			langColor: 'bg-amber-400',
			badge: 'REST Service',
			description:
				'Lightweight task and workflow REST API built in Java for structured resource management and clean backend service patterns.',
			highlights: ['Java Backend', 'RESTful Endpoints', 'Open Source'],
			url: 'https://github.com/MysteriousZero/todoAPI'
		},
		{
			name: 'MysteriousZero.github.io',
			category: 'web',
			language: 'Svelte',
			langColor: 'bg-emerald-400',
			badge: 'Org Hub',
			description:
				'Static SvelteKit + Tailwind CSS organization showcase highlighting MysteriousZero projects, architecture, and contributors.',
			highlights: ['Svelte 5', 'Static SSG', 'Zero Bloat'],
			url: 'https://github.com/MysteriousZero/MysteriousZero.github.io'
		}
	];

	const filters: Array<{ id: Category; label: string }> = [
		{ id: 'all', label: 'All (4)' },
		{ id: 'desktop', label: 'Desktop' },
		{ id: 'backend', label: 'Backend' },
		{ id: 'web', label: 'Web' }
	];

	let activeCategory = $state<Category>('all');
	const visibleRepos = $derived(
		activeCategory === 'all' ? repos : repos.filter((r) => r.category === activeCategory)
	);
</script>

<section id="projects" class="relative py-20 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6">
		<div {@attach reveal()} class="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
			<div>
				<p
					class="mb-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-widest text-emerald-400 uppercase"
				>
					Public Repositories
				</p>
				<h2
					class="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl"
				>
					What MysteriousZero builds.
				</h2>
			</div>

			<!-- Filter Pills -->
			<div class="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#111416] p-1">
				{#each filters as f (f.id)}
					<button
						type="button"
						onclick={() => (activeCategory = f.id)}
						class="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs transition-all duration-200 {activeCategory ===
						f.id
							? 'bg-emerald-500/20 text-emerald-300'
							: 'text-zinc-400 hover:text-zinc-200'}"
					>
						{f.label}
					</button>
				{/each}
			</div>
		</div>

		<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
			{#each visibleRepos as repo (repo.name)}
				<article
					{@attach reveal()}
					class="spring-card group flex flex-col justify-between rounded-2xl border p-6 {repo.featured
						? 'border-emerald-500/35 bg-gradient-to-br from-[#131817] to-[#111416]'
						: 'border-white/[0.08] bg-[#121517] hover:border-white/20'}"
				>
					<div>
						<div class="flex items-center justify-between gap-3">
							<div class="flex items-center gap-2.5">
								<h3 class="font-[family-name:var(--font-display)] text-xl font-bold text-white">
									{repo.name}
								</h3>
								<span
									class="rounded-md border px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] {repo.featured
										? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
										: 'border-white/10 bg-white/[0.04] text-zinc-400'}"
								>
									{repo.badge}
								</span>
							</div>

							<span class="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-zinc-400">
								<span class="h-2 w-2 rounded-full {repo.langColor}"></span>
								{repo.language}
							</span>
						</div>

						<p class="mt-3 text-sm leading-relaxed text-zinc-400">
							{repo.description}
						</p>
					</div>

					<div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
						<div class="flex flex-wrap gap-1.5">
							{#each repo.highlights as tag (tag)}
								<span
									class="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-zinc-300"
								>
									{tag}
								</span>
							{/each}
						</div>

						<a
							href={repo.url}
							target="_blank"
							rel="external noopener noreferrer"
							class="font-[family-name:var(--font-mono)] text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
						>
							Repository &rarr;
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
