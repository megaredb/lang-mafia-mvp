<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { auth } from '$lib/stores/auth';
</script>

<div class="hero min-h-[70vh] bg-base-200 rounded-box mt-4 relative overflow-hidden">
	<div
		class="hero-overlay bg-opacity-60 bg-[url('https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20 absolute inset-0"
	></div>
	<div class="hero-content text-center text-neutral-content relative z-10">
		<div class="max-w-md">
			<h1 class="mb-5 text-5xl font-bold font-['Courier_New'] text-primary drop-shadow-lg">
				{@html m.hero_title()}
			</h1>
			<p class="mb-5 text-lg font-medium text-base-content">
				{m.hero_subtitle()}
			</p>
			<a
				href={$auth.isLoggedIn ? '/dashboard' : '/login'}
				class="btn btn-primary btn-lg shadow-xl hover:scale-105 transition-transform"
				>{m.hero_cta()}</a
			>
		</div>
	</div>
</div>

<div class="py-16 container mx-auto px-4">
	<h2 class="text-3xl font-bold text-center mb-12 text-secondary">{m.how_it_works()}</h2>
	<ul class="steps steps-vertical lg:steps-horizontal w-full">
		<li class="step step-primary" data-content="1">
			<div class="card bg-base-100 shadow-xl w-full max-w-xs mx-auto mt-4">
				<div class="card-body items-center text-center">
					<h3 class="card-title">{m.step_register()}</h3>
					<p>{m.step_register_desc()}</p>
				</div>
			</div>
		</li>
		<li class="step step-primary" data-content="2">
			<div class="card bg-base-100 shadow-xl w-full max-w-xs mx-auto mt-4">
				<div class="card-body items-center text-center">
					<h3 class="card-title">{m.step_join()}</h3>
					<p>{m.step_join_desc()}</p>
				</div>
			</div>
		</li>
		<li class="step step-accent" data-content="3">
			<div class="card bg-base-100 shadow-xl w-full max-w-xs mx-auto mt-4">
				<div class="card-body items-center text-center">
					<h3 class="card-title">{m.step_survive()}</h3>
					<p>{m.step_survive_desc()}</p>
				</div>
			</div>
		</li>
	</ul>
</div>

<div class="py-16 bg-base-100 rounded-box my-8 text-center">
	<h2 class="text-3xl font-bold mb-8">{m.ready_to_talk()}</h2>
	<div class="stats shadow stats-vertical lg:stats-horizontal">
		<div class="stat">
			<div class="stat-figure text-primary">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					class="inline-block w-8 h-8 stroke-current"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
					></path></svg
				>
			</div>
			<div class="stat-title">{m.stats_games()}</div>
			<div class="stat-value text-primary">25.6K</div>
			<div class="stat-desc">{m.stats_games_desc()}</div>
		</div>

		<div class="stat">
			<div class="stat-figure text-secondary">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					class="inline-block w-8 h-8 stroke-current"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M13 10V3L4 14h7v7l9-11h-7z"
					></path></svg
				>
			</div>
			<div class="stat-title">{m.stats_active()}</div>
			<div class="stat-value text-secondary">2.6M</div>
			<div class="stat-desc">{m.stats_active_desc()}</div>
		</div>
	</div>
</div>
