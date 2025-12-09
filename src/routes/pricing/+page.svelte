<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { fade } from 'svelte/transition';
</script>

<div class="container mx-auto p-4 py-12" in:fade>
	<div class="text-center mb-12">
		<h1 class="text-4xl font-bold font-['Courier_New'] text-primary mb-4">{m.pricing_title()}</h1>
		<p class="text-xl text-base-content/70">{m.pricing_subtitle()}</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
		<!-- Free Plan -->
		<div
			class="card bg-base-100 shadow-xl border border-base-200 hover:border-primary transition-colors"
		>
			<div class="card-body items-center text-center">
				<h2 class="card-title text-2xl">{m.plan_free()}</h2>
				<p class="text-sm opacity-70 mb-4">{m.plan_free_desc()}</p>
				<div class="text-4xl font-bold my-4">
					{m.price_free()}<span class="text-sm font-normal">/mo</span>
				</div>
				<ul class="space-y-2 mb-8">
					<li class="flex items-center gap-2">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5 text-success"
							viewBox="0 0 20 20"
							fill="currentColor"
							><path
								fill-rule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clip-rule="evenodd"
							/></svg
						>
						{m.feature_ads()}
					</li>
				</ul>
				<div class="card-actions">
					<button class="btn btn-outline btn-primary">{m.btn_choose()}</button>
				</div>
			</div>
		</div>

		<!-- Pro Plan -->
		<div class="card bg-base-100 shadow-xl border-2 border-primary transform scale-105 z-10">
			<div class="absolute top-0 right-0 p-2">
				<div class="badge badge-secondary">POPULAR</div>
			</div>
			<div class="card-body items-center text-center">
				<h2 class="card-title text-2xl text-primary">{m.plan_pro()}</h2>
				<p class="text-sm opacity-70 mb-4">{m.plan_pro_desc()}</p>
				<div class="text-4xl font-bold my-4">
					{m.price_pro()}<span class="text-sm font-normal">/mo</span>
				</div>
				<ul class="space-y-2 mb-8">
					<li class="flex items-center gap-2">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5 text-success"
							viewBox="0 0 20 20"
							fill="currentColor"
							><path
								fill-rule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clip-rule="evenodd"
							/></svg
						>
						{m.feature_no_ads()}
					</li>
					<li class="flex items-center gap-2">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5 text-success"
							viewBox="0 0 20 20"
							fill="currentColor"
							><path
								fill-rule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clip-rule="evenodd"
							/></svg
						>
						{m.feature_custom_rooms()}
					</li>
					<li class="flex items-center gap-2">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5 text-success"
							viewBox="0 0 20 20"
							fill="currentColor"
							><path
								fill-rule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clip-rule="evenodd"
							/></svg
						>
						{m.feature_custom_scenarios()}
					</li>
					<li class="flex items-center gap-2">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5 text-success"
							viewBox="0 0 20 20"
							fill="currentColor"
							><path
								fill-rule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clip-rule="evenodd"
							/></svg
						>
						{m.feature_analytics()}
					</li>
				</ul>
				<div class="card-actions">
					<button class="btn btn-primary">{m.btn_choose()}</button>
				</div>
			</div>
		</div>

		<!-- Enterprise Plan -->
		<div
			class="card bg-base-100 shadow-xl border border-base-200 hover:border-primary transition-colors"
		>
			<div class="card-body items-center text-center">
				<h2 class="card-title text-2xl">{m.plan_enterprise()}</h2>
				<p class="text-sm opacity-70 mb-4">{m.plan_enterprise_desc()}</p>
				<div class="text-4xl font-bold my-4">{m.price_enterprise()}</div>
				<ul class="space-y-2 mb-8">
					<li class="flex items-center gap-2">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5 text-success"
							viewBox="0 0 20 20"
							fill="currentColor"
							><path
								fill-rule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clip-rule="evenodd"
							/></svg
						>
						{m.feature_custom_rooms()}
					</li>
					<li class="flex items-center gap-2">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5 text-success"
							viewBox="0 0 20 20"
							fill="currentColor"
							><path
								fill-rule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clip-rule="evenodd"
							/></svg
						>
						{m.feature_priority()}
					</li>
				</ul>
				<div class="card-actions">
					<button class="btn btn-outline">{m.btn_contact()}</button>
				</div>
			</div>
		</div>
	</div>
</div>
