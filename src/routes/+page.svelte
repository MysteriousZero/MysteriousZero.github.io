<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Projects from '#lib/components/Projects.svelte';
	import MindSpotlight from '#lib/components/MindSpotlight.svelte';
	import Members from '#lib/components/Members.svelte';
	import Principles from '#lib/components/Principles.svelte';
	import Footer from '#lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>MysteriousZero — Open-Source Engineering Collective</title>
	<meta
		name="description"
		content="MysteriousZero is an open-source engineering collective building local-first desktop tools like Mind, multi-tenant backend services like Auth-Haven, and developer software."
	/>
</svelte:head>

<div class="flex min-h-screen flex-col bg-[#0b0d0e] font-[family-name:var(--font-sans)] text-zinc-100">
	<Navbar />
	<main class="flex-1">
		<Hero />
		<Projects />
		<MindSpotlight />
		<Members />
		<Principles />
	</main>
	<Footer />
</div>
