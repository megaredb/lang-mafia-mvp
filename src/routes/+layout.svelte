<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { auth } from '$lib/stores/auth';
	import * as m from '$lib/paraglide/messages';
	import { locales, setLocale, type Locale, getLocale } from '$lib/paraglide/runtime';

	// Handle language switching
	function switchLanguage(lang: Locale) {
		setLocale(lang);
		auth.updateLanguage(lang);
	}

	const languagesEmoji = {
		en: '🇺🇸',
		uk: '🇺🇦',
		de: '🇩🇪',
		es: '🇪🇸'
	};
</script>

<div class="min-h-screen flex flex-col bg-base-200 font-sans">
	<!-- Navbar -->
	<div class="navbar bg-base-100 shadow-lg z-50">
		<div class="navbar-start">
			<div class="dropdown">
				<div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-5 w-5"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 6h16M4 12h8m-8 6h16"
						/></svg
					>
				</div>
				<ul
					tabindex="0"
					class="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52"
				>
					<li><a href="/">{m.nav_home()}</a></li>
					<li><a href="/dashboard">{m.nav_lobbies()}</a></li>
					<li><a href="/pricing">{m.nav_pricing()}</a></li>
				</ul>
			</div>
			<a href="/" class="btn btn-ghost text-xl font-bold text-primary">🌍 Lang Mafia</a>
		</div>
		<div class="navbar-center hidden lg:flex">
			<ul class="menu menu-horizontal px-1">
				<li><a href="/" class:active={page.url.pathname === '/'}>{m.nav_home()}</a></li>
				<li>
					<a href="/dashboard" class:active={page.url.pathname === '/dashboard'}
						>{m.nav_lobbies()}</a
					>
				</li>
				<li>
					<a href="/pricing" class:active={page.url.pathname === '/pricing'}>{m.nav_pricing()}</a>
				</li>
			</ul>
		</div>
		<div class="navbar-end gap-2">
			<!-- Language Switcher -->
			<div class="dropdown dropdown-end">
				<div tabindex="0" role="button" class="btn btn-ghost btn-sm">
					<span class="font-serif">{languagesEmoji[getLocale()]}</span>
					{getLocale().toUpperCase()}
				</div>
				<ul tabindex="0" class="dropdown-content z-1 menu p-2 shadow bg-base-100 rounded-box w-52">
					{#each locales as lang}
						<li>
							<button on:click={() => switchLanguage(lang as Locale)}
								><span class="font-serif">{languagesEmoji[lang]}</span> {lang.toUpperCase()}</button
							>
						</li>
					{/each}
				</ul>
			</div>

			<button class="btn btn-accent btn-sm btn-outline hidden sm:flex">{m.nav_go_premium()}</button>

			{#if $auth.isLoggedIn && $auth.user}
				<div class="dropdown dropdown-end">
					<div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
						<div class="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
							<img alt="User Avatar" src={$auth.user.avatar} />
						</div>
					</div>
					<ul
						tabindex="0"
						class="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
					>
						<li>
							<a class="justify-between"
								>{m.nav_profile()} <span class="badge">{m.nav_new()}</span></a
							>
						</li>
						<li><a>{m.nav_settings()}</a></li>
						<hr class="dropdown-divider mt-1 mb-2" />
						<li>
							<button class="btn btn-error btn-sm btn-soft" on:click={() => auth.logout()}
								>{m.nav_logout()}</button
							>
						</li>
					</ul>
				</div>
			{:else}
				<a href="/login" class="btn btn-primary btn-sm">{m.nav_login()}</a>
			{/if}
		</div>
	</div>

	<!-- Main Content -->
	<main class="grow container mx-auto p-4">
		<slot />
	</main>

	<!-- Footer -->
	<footer class="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
		<nav>
			<h6 class="footer-title">{m.footer_services()}</h6>
			<a class="link link-hover">{m.footer_branding()}</a>
			<a class="link link-hover">{m.footer_design()}</a>
			<a class="link link-hover">{m.footer_marketing()}</a>
			<a class="link link-hover">{m.footer_advertisement()}</a>
		</nav>
		<nav>
			<h6 class="footer-title">{m.footer_company()}</h6>
			<a class="link link-hover">{m.footer_about()}</a>
			<a class="link link-hover">{m.footer_contact()}</a>
			<a class="link link-hover">{m.footer_jobs()}</a>
			<a class="link link-hover">{m.footer_press()}</a>
		</nav>
		<nav>
			<h6 class="footer-title">{m.footer_legal()}</h6>
			<a class="link link-hover">{m.footer_terms()}</a>
			<a class="link link-hover">{m.footer_privacy()}</a>
			<a class="link link-hover">{m.footer_cookie()}</a>
		</nav>
	</footer>
</div>
