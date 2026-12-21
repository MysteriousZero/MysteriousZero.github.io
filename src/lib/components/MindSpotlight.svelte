<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';

	interface ViewTab {
		id: string;
		title: string;
		subtitle: string;
		image: string;
		alt: string;
		highlights: string[];
	}

	const views: ViewTab[] = [
		{
			id: 'workspace',
			title: 'Main Workspace',
			subtitle: 'Schema tree, multi-tab SQL/MQL editor, and live result grid in one native frame.',
			image: '/screenshots/main-workspace.png',
			alt: 'Mind main workspace showing database tables tree, SQL editor, and Data results tab',
			highlights: ['Data / Plan / History / Saved', 'CSV & JSON export', 'Live column & trigger tree']
		},
		{
			id: 'erd',
			title: 'Interactive ERD',
			subtitle: 'Pan, zoom, and drag tables across a dot-matrix canvas with automatic FK wiring.',
			image: '/screenshots/schema-browser-erd.png',
			alt: 'Mind interactive Entity-Relationship Diagram showing 13 tables and 13 relationships',
			highlights: ['PK / FK color-coded badges', 'Pan, zoom & drag nodes', 'Double-click to inspect']
		},
		{
			id: 'transactions',
			title: 'Transaction Control',
			subtitle: 'Explicit transaction state bar with one-click Commit and Rollback safeguards.',
			image: '/screenshots/query-editor-transaction.png',
			alt: 'Mind query editor showing active transaction state with Commit and Rollback controls',
			highlights: ['In Transaction indicator', 'Custom SQL & MQL lexers', 'Session tab recovery']
		}
	];

	let activeIndex = $state(0);
	let copiedCmd = $state(false);
	const currentView = $derived(views[activeIndex]);

	async function copyBuildCmd() {
		try {
			await navigator.clipboard.writeText('git clone https://github.com/MysteriousZero/Mind.git && cd Mind && cargo run');
			copiedCmd = true;
			setTimeout(() => (copiedCmd = false), 1800);
		} catch {
			copiedCmd = false;
		}
	}
</script>

<section id="mind" class="relative py-20 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6">
		<div
			{@attach reveal()}
			class="overflow-hidden rounded-3xl border border-emerald-500/25 bg-[#101315] p-6 sm:p-10"
		>
			<!-- Header -->
			<div class="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
				<div class="max-w-2xl">
					<div class="mb-2 flex flex-wrap items-center gap-2">
						<span
							class="rounded-md border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-emerald-300"
						>
							FLAGSHIP PROJECT
						</span>
						<span class="font-[family-name:var(--font-mono)] text-xs text-zinc-400">
							Rust · GTK4 · GtkSourceView 5 · MIT
						</span>
					</div>
					<h2
						class="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl"
					>
						Mind — Local-First Database Client
					</h2>
					<p class="mt-3 text-sm leading-relaxed text-zinc-400">
						Supports <strong class="text-zinc-200">SQLite</strong>,
						<strong class="text-zinc-200">PostgreSQL</strong>,
						<strong class="text-zinc-200">MySQL</strong>, and
						<strong class="text-zinc-200">MongoDB</strong> with zero telemetry, local workspace storage
						(<code class="text-zinc-300">mind.db</code>), OS keyring secret isolation
						(<code class="text-zinc-300">org.freedesktop.secrets</code>), and explicit
						<code class="text-zinc-300">rustls</code> TLS verification.
					</p>
				</div>

				<div class="flex flex-wrap gap-2.5">
					<a
						href="https://github.com/MysteriousZero/Mind"
						target="_blank"
						rel="noopener noreferrer"
						class="spring-card inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
					>
						View Mind on GitHub
					</a>
					<a
						href="https://github.com/MysteriousZero/Mind/wiki"
						target="_blank"
						rel="noopener noreferrer"
						class="spring-card inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-white/25"
					>
						User Wiki
					</a>
				</div>
			</div>

			<!-- View Switcher Tabs -->
			<div class="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
				{#each views as view, idx (view.id)}
					<button
						type="button"
						onclick={() => (activeIndex = idx)}
						class="spring-card rounded-xl border p-3.5 text-left transition-all duration-200 {activeIndex ===
						idx
							? 'border-emerald-500/45 bg-emerald-500/[0.09]'
							: 'border-white/[0.08] bg-[#14171a] hover:border-white/20'}"
					>
						<div class="flex items-center justify-between">
							<span class="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
								{view.title}
							</span>
							<span
								class="h-2 w-2 rounded-full {activeIndex === idx
									? 'bg-emerald-400'
									: 'bg-zinc-700'}"
							></span>
						</div>
						<p class="mt-1 text-xs leading-relaxed text-zinc-400">{view.subtitle}</p>
					</button>
				{/each}
			</div>

			<!-- Screenshot Frame -->
			<div class="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e10]">
				<div class="relative aspect-[16/10] w-full overflow-hidden">
					{#each views as view, idx (view.id)}
						<img
							src={view.image}
							alt={view.alt}
							loading={idx === 0 ? 'eager' : 'lazy'}
							class="absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 {activeIndex ===
							idx
								? 'scale-100 opacity-100'
								: 'pointer-events-none scale-[1.015] opacity-0'}"
						/>
					{/each}
				</div>

				<div
					class="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#14171a] px-4 py-3"
				>
					<div class="flex flex-wrap items-center gap-2">
						{#each currentView.highlights as tag (tag)}
							<span
								class="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-zinc-300"
							>
								{tag}
							</span>
						{/each}
					</div>

					<button
						type="button"
						onclick={copyBuildCmd}
						class="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0c0e10] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
					>
						<span class="text-emerald-400">$</span>
						<span>cargo run</span>
						<span class="text-zinc-500">{copiedCmd ? 'Copied!' : 'Copy'}</span>
					</button>
				</div>
			</div>
		</div>
	</div>
</section>
