<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { mockRooms } from '$lib/mockData';
	import type { Room } from '$lib/mockData';
	import { fade, fly } from 'svelte/transition';

	let selectedLanguage = 'all';
	let selectedLevel = 'all';

	$: filteredRooms = mockRooms.filter((room) => {
		const langMatch = selectedLanguage === 'all' || room.language === selectedLanguage;
		const levelMatch = selectedLevel === 'all' || room.level === selectedLevel;
		return langMatch && levelMatch;
	});

	let isCreateModalOpen = false;
</script>

<div class="container mx-auto p-4" in:fade>
	<div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
		<h1 class="text-4xl font-bold font-['Courier_New'] text-primary">{m.lobby_title()}</h1>

		<div class="flex gap-2">
			<select class="select select-bordered w-full max-w-xs" bind:value={selectedLanguage}>
				<option value="all">{m.filter_all_languages()}</option>
				<option value="en">English</option>
				<option value="es">Espanol</option>
				<option value="de">Deutsch</option>
				<option value="uk">Українська</option>
			</select>

			<select class="select select-bordered w-full max-w-xs" bind:value={selectedLevel}>
				<option value="all">{m.filter_all_levels()}</option>
				<option value="A2">A2</option>
				<option value="B1">B1</option>
				<option value="B2">B2</option>
				<option value="C1">C1</option>
			</select>

			<button class="btn btn-primary" on:click={() => (isCreateModalOpen = true)}
				>{m.btn_create_room()}</button
			>
		</div>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
		{#each filteredRooms as room (room.id)}
			<div
				class="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow border border-base-200"
				in:fly={{ y: 20, duration: 300 }}
			>
				<div class="card-body">
					<h2 class="card-title justify-between">
						{room.name}
						<div class="badge badge-secondary">{room.level}</div>
					</h2>
					<p class="text-sm text-base-content/70">
						{m.room_host()} <span class="font-semibold">{room.host}</span>
					</p>
					<div class="flex items-center gap-2 mt-2">
						<div class="badge badge-outline">{room.language.toUpperCase()}</div>
						<progress
							class="progress progress-primary w-full"
							value={room.players}
							max={room.maxPlayers}
						></progress>
						<span class="text-xs font-mono">{room.players}/{room.maxPlayers}</span>
					</div>
					<div class="card-actions justify-end mt-4">
						<a href="/game/{room.id}" class="btn btn-primary btn-sm">{m.btn_join()}</a>
					</div>
				</div>
			</div>
		{/each}
	</div>

	{#if filteredRooms.length === 0}
		<div class="text-center py-12 text-base-content/50">
			<p class="text-xl">{m.no_rooms()}</p>
		</div>
	{/if}
</div>

<!-- Create Room Modal -->
<dialog class="modal" class:modal-open={isCreateModalOpen}>
	<div class="modal-box">
		<h3 class="font-bold text-lg">{m.modal_create_title()}</h3>
		<div class="py-4 flex flex-col gap-4">
			<input type="text" placeholder={m.modal_room_name()} class="input input-bordered w-full" />
			<select class="select select-bordered w-full">
				<option disabled selected>{m.modal_select_language()}</option>
				<option>English</option>
				<option>Espanol</option>
				<option>Deutsch</option>
				<option>Українська</option>
			</select>
			<select class="select select-bordered w-full">
				<option disabled selected>{m.modal_select_level()}</option>
				<option>A2</option>
				<option>B1</option>
				<option>B2</option>
				<option>C1</option>
			</select>
		</div>
		<div class="modal-action">
			<button class="btn" on:click={() => (isCreateModalOpen = false)}>{m.btn_cancel()}</button>
			<button class="btn btn-primary" on:click={() => (isCreateModalOpen = false)}
				>{m.btn_create()}</button
			>
		</div>
	</div>
	<form method="dialog" class="modal-backdrop">
		<button on:click={() => (isCreateModalOpen = false)}>close</button>
	</form>
</dialog>
