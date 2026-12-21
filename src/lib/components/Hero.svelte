<script lang="ts">
	interface OrgProjectPreview {
		id: string;
		name: string;
		stack: string;
		role: string;
		summary: string;
		href: string;
	}

	const previews: OrgProjectPreview[] = [
		{
			id: 'mind',
			name: 'Mind',
			stack: 'Rust · GTK4 · GtkSourceView 5',
			role: 'Flagship Desktop App',
			summary:
				'Lean, local-first database client for SQLite, PostgreSQL, MySQL, and MongoDB with interactive ERD and OS keyring secret isolation.',
			href: '#mind'
		},
		{
			id: 'auth-haven',
			name: 'Auth-Haven',
			stack: 'Go · HTTP/gRPC · PostgreSQL · Redis',
			role: 'Identity & Access',
			summary:
				'Multi-tenant authentication and authorization service featuring JWT sessions, MFA, RBAC, and structured audit logging.',
			href: '#projects'
		},
		{
			id: 'todoapi',
			name: 'todoAPI',
			stack: 'Java · REST API',
			role: 'Backend Service',
			summary:
				'Clean, lightweight task and workflow API service built for predictable CRUD operations and service composition.',
			href: '#projects'
		}
	];

	let activePreviewId = $state('mind');
	const activePreview = $derived(previews.find((p) => p.id === activePreviewId) ?? previews[0]);
</script>

<section id="top" class="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24">
	<!-- Subtle dot matrix + emerald focus -->
	<div class="dot-canvas pointer-events-none absolute inset-0 opacity-55"></div>
	<div
		class="animate-beam pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.15)_0%,rgba(16,185,129,0.03)_45%,transparent_75%)] blur-2xl"
	></div>
	<div
		class="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0d0e] to-transparent"
	></div>

	<div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
		<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
			<!-- Left Org Narrative -->
			<div class="lg:col-span-7">
				<div
					class="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300"
					style="--stagger-delay: 0ms;"
				>
					<span class="relative flex h-2 w-2">
						<span
							class="animate-status-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400"
						></span>
						<span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
					</span>
					<span class="font-[family-name:var(--font-mono)]">
						MysteriousZero · Open-Source Engineering Org
					</span>
				</div>

				<h1
					class="hero-stagger font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
					style="--stagger-delay: 70ms;"
				>
					Tools built for
					<span
						class="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent"
					>
						data ownership
					</span>
					and native speed.
				</h1>

				<p
					class="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
					style="--stagger-delay: 140ms;"
				>
					<strong class="font-medium text-zinc-200">MysteriousZero</strong> is an engineering
					collective building local-first desktop apps, multi-tenant backend infrastructure, and
					self-hosted developer tools in Rust, Go, Java, and Svelte.
				</p>

				<div
					class="hero-stagger mt-8 flex flex-wrap items-center gap-3.5"
					style="--stagger-delay: 210ms;"
				>
					<a
						href="#projects"
						class="spring-card group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_rgba(16,185,129,0.25)] hover:bg-emerald-400"
					>
						<span>Explore Projects</span>
						<svg
							viewBox="0 0 20 20"
							fill="currentColor"
							class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
							aria-hidden="true"
						>
							<path
								fill-rule="evenodd"
								d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
								clip-rule="evenodd"
							/>
						</svg>
					</a>

					<a
						href="#mind"
						class="spring-card inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 hover:border-emerald-400/55 hover:bg-emerald-500/20"
					>
						<span>Flagship: Mind</span>
					</a>

					<a
						href="#members"
						class="spring-card inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-200 hover:border-white/25 hover:bg-white/[0.08]"
					>
						<span>Meet Members</span>
					</a>
				</div>
			</div>

			<!-- Right Interactive Org Stack Card -->
			<div class="hero-stagger lg:col-span-5" style="--stagger-delay: 250ms;">
				<div
					class="overflow-hidden rounded-2xl border border-white/10 bg-[#111416] shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
				>
					<div
						class="flex items-center justify-between border-b border-white/[0.08] bg-[#16191c] px-4 py-3"
					>
						<span class="font-[family-name:var(--font-mono)] text-xs font-semibold text-zinc-200">
							org/MysteriousZero
						</span>
						<span
							class="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-emerald-300"
						>
							4 Public Repos
						</span>
					</div>

					<div class="p-4">
						<div class="space-y-2" role="tablist" aria-label="Organization project highlights">
							{#each previews as item (item.id)}
								<button
									type="button"
									role="tab"
									aria-selected={activePreviewId === item.id}
									onclick={() => (activePreviewId = item.id)}
									class="flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 {activePreviewId ===
									item.id
										? 'border-emerald-500/45 bg-emerald-500/[0.09]'
										: 'border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'}"
								>
									<div>
										<div class="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
											{item.name}
										</div>
										<div class="font-[family-name:var(--font-mono)] text-[11px] text-zinc-400">
											{item.stack}
										</div>
									</div>
									<span
										class="rounded border px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] {activePreviewId ===
										item.id
											? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
											: 'border-white/10 text-zinc-500'}"
									>
										{item.role}
									</span>
								</button>
							{/each}
						</div>

						<div class="mt-4 rounded-xl border border-white/[0.07] bg-[#0c0e10] p-4">
							<p class="text-xs leading-relaxed text-zinc-300">
								{activePreview.summary}
							</p>
							<div class="mt-3 flex items-center justify-between">
								<span class="font-[family-name:var(--font-mono)] text-[11px] text-zinc-500">
									Zero telemetry · Open source
								</span>
								<a
									href={activePreview.id === 'mind' ? '#mind' : '#projects'}
									class="font-[family-name:var(--font-mono)] text-xs font-medium text-emerald-400 hover:text-emerald-300"
								>
									Inspect &rarr;
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
