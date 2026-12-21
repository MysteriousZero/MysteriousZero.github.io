<script lang="ts">
	import { onMount } from 'svelte';
	import { reveal } from '#lib/actions/reveal.js';

	interface Member {
		login: string;
		name: string;
		role: string;
		bio: string;
		avatar: string;
		url: string;
		focus: string[];
	}

	interface GitHubOrgMember {
		login: string;
		avatar_url: string;
		html_url: string;
	}

	interface GitHubUserProfile {
		login: string;
		name: string | null;
		bio: string | null;
		avatar_url: string;
		html_url: string;
	}

	const initialMembers: Member[] = [
		{
			login: 'SamsterZero',
			name: 'Vinay Mhatre',
			role: 'Organization Member & Maintainer',
			bio: 'Software Engineer building backend systems, modern web apps & self-hosted tools with data ownership in mind.',
			avatar: 'https://avatars.githubusercontent.com/u/90505086?v=4',
			url: 'https://github.com/SamsterZero',
			focus: ['Mind', 'Auth-Haven', 'todoAPI']
		},
		{
			login: 'MFJonesZero',
			name: 'Jones',
			role: 'Organization Member',
			bio: 'Core member of the MysteriousZero open-source engineering collective.',
			avatar: 'https://avatars.githubusercontent.com/u/229570912?v=4',
			url: 'https://github.com/MFJonesZero',
			focus: ['MysteriousZero']
		}
	];

	let publicMembers = $state<Member[]>(initialMembers);
	let syncedLive = $state(false);

	onMount(async () => {
		try {
			const res = await fetch('https://api.github.com/orgs/MysteriousZero/public_members');
			if (!res.ok) return;
			const orgMembers: GitHubOrgMember[] = await res.json();
			if (!Array.isArray(orgMembers) || orgMembers.length === 0) return;

			const knownByLogin = new Map(initialMembers.map((m) => [m.login.toLowerCase(), m]));

			const enriched = await Promise.all(
				orgMembers.map(async (entry): Promise<Member> => {
					const existing = knownByLogin.get(entry.login.toLowerCase());
					try {
						const userRes = await fetch(`https://api.github.com/users/${entry.login}`);
						if (userRes.ok) {
							const profile: GitHubUserProfile = await userRes.json();
							return {
								login: profile.login,
								name: profile.name || existing?.name || profile.login,
								role: existing?.role ?? 'Organization Member',
								bio:
									profile.bio ||
									existing?.bio ||
									'Public member of the MysteriousZero open-source collective.',
								avatar: profile.avatar_url || entry.avatar_url,
								url: profile.html_url || entry.html_url,
								focus: existing?.focus ?? ['MysteriousZero']
							};
						}
					} catch {
						// Fall back to org member payload if user profile request fails
					}

					return (
						existing ?? {
							login: entry.login,
							name: entry.login,
							role: 'Organization Member',
							bio: 'Public member of the MysteriousZero open-source collective.',
							avatar: entry.avatar_url,
							url: entry.html_url,
							focus: ['MysteriousZero']
						}
					);
				})
			);

			if (enriched.length > 0) {
				publicMembers = enriched;
				syncedLive = true;
			}
		} catch {
			// Keep verified initial members on network/rate-limit errors
		}
	});
</script>

<section id="members" class="relative py-20 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6">
		<div {@attach reveal()} class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
			<div class="max-w-2xl">
				<p
					class="mb-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-widest text-emerald-400 uppercase"
				>
					Organization Members
				</p>
				<h2
					class="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl"
				>
					The people behind MysteriousZero.
				</h2>
				<p class="mt-3 text-sm leading-relaxed text-zinc-400">
					Public members of the MysteriousZero GitHub organization, synced live from GitHub.
				</p>
			</div>

			<div class="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-zinc-400">
				<span
					class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-emerald-300"
				>
					<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
					{publicMembers.length} Public {publicMembers.length === 1 ? 'Member' : 'Members'}
					{#if syncedLive}
						· Live
					{/if}
				</span>
			</div>
		</div>

		<div class="grid grid-cols-1 gap-5 md:grid-cols-2">
			{#each publicMembers as member (member.login)}
				<article
					{@attach reveal()}
					class="spring-card flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121517] p-6 hover:border-emerald-500/35"
				>
					<div class="flex flex-col gap-5 sm:flex-row sm:items-start">
						<img
							src={member.avatar}
							alt="{member.name} avatar"
							width="72"
							height="72"
							class="h-18 w-18 shrink-0 rounded-2xl border border-white/10 object-cover"
						/>
						<div class="min-w-0 flex-1">
							<div class="flex flex-wrap items-center justify-between gap-2">
								<div>
									<h3 class="font-[family-name:var(--font-display)] text-xl font-bold text-white">
										{member.name}
									</h3>
									<p class="font-[family-name:var(--font-mono)] text-xs text-emerald-400">
										@{member.login} · {member.role}
									</p>
								</div>
								<a
									href={member.url}
									target="_blank"
									rel="external noopener noreferrer"
									class="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
								>
									GitHub &rarr;
								</a>
							</div>
							<p class="mt-3 text-sm leading-relaxed text-zinc-400">
								{member.bio}
							</p>
						</div>
					</div>

					<div class="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
						{#each member.focus as area (area)}
							<span
								class="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-zinc-300"
							>
								{area}
							</span>
						{/each}
					</div>
				</article>
			{/each}
		</div>

		<!-- Open Collective / Contribute Banner -->
		<article
			{@attach reveal()}
			class="spring-card dot-canvas mt-5 flex flex-col justify-between gap-6 rounded-2xl border border-dashed border-white/15 bg-[#0e1113] p-6 hover:border-emerald-500/40 md:flex-row md:items-center"
		>
			<div class="max-w-2xl">
				<span
					class="inline-block rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-emerald-300"
				>
					OPEN SOURCE COLLECTIVE
				</span>
				<h3 class="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
					Want to collaborate with MysteriousZero?
				</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-zinc-400">
					Pull requests, bug reports, and contributions are welcome across Rust, Go, Java, and
					Svelte repositories.
				</p>
			</div>

			<div class="flex shrink-0 flex-wrap gap-2.5">
				<a
					href="https://github.com/MysteriousZero"
					target="_blank"
					rel="noopener noreferrer"
					class="rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
				>
					Browse Organization
				</a>
				<a
					href="https://github.com/MysteriousZero/Mind/blob/main/CONTRIBUTING.md"
					target="_blank"
					rel="noopener noreferrer"
					class="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
				>
					Contributing Guide
				</a>
			</div>
		</article>
	</div>
</section>
