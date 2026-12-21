<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer class="border-t border-white/[0.08] bg-[#090b0c] py-12 text-zinc-400">
	<div class="mx-auto max-w-6xl px-4 sm:px-6">
		<div class="flex flex-col justify-between gap-8 md:flex-row md:items-center">
			<div>
				<div class="flex items-center gap-2.5">
					<span
						class="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white"
					>
						MysteriousZero
					</span>
					<span
						class="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-zinc-400"
					>
						Open Source
					</span>
				</div>
				<p class="mt-2 text-xs text-zinc-500">
					Engineering systems tools, backend infrastructure, and local-first software.
				</p>
			</div>

			<div class="flex flex-wrap gap-x-6 gap-y-2 text-xs">
				<a
					href="https://github.com/MysteriousZero"
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors hover:text-emerald-400"
				>
					GitHub Org
				</a>
				<a
					href="https://github.com/MysteriousZero/Mind"
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors hover:text-emerald-400"
				>
					Mind
				</a>
				<a
					href="https://github.com/MysteriousZero/Auth-Haven"
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors hover:text-emerald-400"
				>
					Auth-Haven
				</a>
				<a
					href="https://github.com/MysteriousZero/todoAPI"
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors hover:text-emerald-400"
				>
					todoAPI
				</a>
				<a
					href="https://github.com/MysteriousZero/Mind/wiki"
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors hover:text-emerald-400"
				>
					Mind Wiki
				</a>
			</div>
		</div>

		<div
			class="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-[11px] text-zinc-600 sm:flex-row"
		>
			<p>&copy; {currentYear} MysteriousZero. Built with SvelteKit &amp; Tailwind CSS.</p>
			<p class="font-[family-name:var(--font-mono)]">Rust · Go · Java · Svelte</p>
		</div>
	</div>
</footer>
