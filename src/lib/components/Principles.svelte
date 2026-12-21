<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';

	const principles = [
		{
			code: '01',
			title: 'Local-First & Data Ownership',
			description:
				'Software should respect user sovereignty. Workspace state stays on your disk, secrets stay in your OS keyring, and telemetry stays at zero.'
		},
		{
			code: '02',
			title: 'Native & Lean Engineering',
			description:
				'We pick the right systems tool for the job—Rust + GTK4 for responsive desktop UIs, Go for concurrent services, and static Svelte for the web.'
		},
		{
			code: '03',
			title: 'Explicit Security Boundaries',
			description:
				'From rustls certificate verification in Mind to RBAC, MFA, and audit logging in Auth-Haven, security defaults are explicit and inspectable.'
		}
	];
</script>

<section id="principles" class="relative py-20 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6">
		<div {@attach reveal()} class="mb-10 max-w-2xl">
			<p
				class="mb-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-widest text-emerald-400 uppercase"
			>
				Engineering Ethos
			</p>
			<h2
				class="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl"
			>
				How we ship software.
			</h2>
		</div>

		<div class="grid grid-cols-1 gap-4 md:grid-cols-3">
			{#each principles as item (item.code)}
				<div
					{@attach reveal()}
					class="spring-card rounded-2xl border border-white/[0.08] bg-[#121517] p-6 hover:border-emerald-500/35"
				>
					<span class="font-[family-name:var(--font-mono)] text-xs font-semibold text-emerald-400">
						{item.code}
					</span>
					<h3 class="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
						{item.title}
					</h3>
					<p class="mt-2 text-sm leading-relaxed text-zinc-400">
						{item.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
