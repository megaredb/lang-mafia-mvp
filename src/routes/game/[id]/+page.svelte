<script lang="ts">
	import { page } from '$app/stores';
	import { mockChatMessages, mockRooms } from '$lib/mockData';
	import type { ChatMessage } from '$lib/mockData';
	import { onMount } from 'svelte';
	import { fade, slide } from 'svelte/transition';
	import * as m from '$lib/paraglide/messages';

	let gameId = $page.params.id;
	let isDay = true;
	let roleRevealed = false;
	let messages = [...mockChatMessages];
	let newMessage = '';

	// Determine game language from mockRooms
	// In a real app, this would be fetched from the backend
	const room = mockRooms.find((r) => r.id === gameId);
	const gameLanguage = room?.language || 'en';

	// Mock players
	const players = [
		{ name: 'Me', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob', isAlive: true },
		{
			name: 'Maria',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
			isAlive: true
		},
		{ name: 'Hans', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hans', isAlive: true },
		{
			name: 'John',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
			isAlive: false
		}, // Dead
		{
			name: 'Oksana',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oksana',
			isAlive: true
		},
		{
			name: 'Luigi',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luigi',
			isAlive: true
		}
	];

	function togglePhase() {
		isDay = !isDay;
		messages = [
			...messages,
			{
				id: Date.now().toString(),
				user: 'System',
				text: isDay
					? m.game_day_start({ locale: gameLanguage })
					: m.game_night_start({ locale: gameLanguage }),
				timestamp: Date.now(),
				isSystem: true
			}
		];
	}

	function sendMessage() {
		if (!newMessage.trim()) return;
		messages = [
			...messages,
			{
				id: Date.now().toString(),
				user: 'Me',
				text: newMessage,
				timestamp: Date.now()
			}
		];
		newMessage = '';
	}
</script>

<div
	class="min-h-[calc(100vh-4rem)] flex flex-col lg:flex-row transition-colors duration-1000 {isDay
		? 'bg-base-200'
		: 'bg-slate-900 text-slate-200'}"
	in:fade
>
	<!-- Main Game Area -->
	<div class="grow p-4 flex flex-col">
		<!-- Header / Phase Indicator -->
		<div class="flex justify-between items-center mb-4">
			<div class="badge badge-lg {isDay ? 'badge-warning' : 'badge-primary'} gap-2 p-4">
				{#if isDay}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-6 w-6"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
						/></svg
					>
					{m.phase_day({ locale: gameLanguage })}
				{:else}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-6 w-6"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
						/></svg
					>
					{m.phase_night({ locale: gameLanguage })}
				{/if}
			</div>

			<button class="btn btn-sm btn-ghost" on:click={togglePhase}>{m.dev_toggle_phase()}</button>
		</div>

		<!-- Video Grid -->
		<div class="grid grid-cols-2 md:grid-cols-3 gap-4 flex-grow">
			{#each players as player}
				<div
					class="relative bg-base-100 rounded-xl overflow-hidden shadow-lg aspect-video flex items-center justify-center {player.isAlive
						? ''
						: 'grayscale opacity-50'}"
				>
					<img src={player.avatar} alt={player.name} class="w-32 h-32" />
					<div
						class="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-sm backdrop-blur-sm"
					>
						{player.name}
					</div>
					{#if !player.isAlive}
						<div class="absolute inset-0 flex items-center justify-center bg-black/30">
							<span
								class="text-red-500 font-bold text-2xl rotate-[-15deg] border-4 border-red-500 p-2 rounded"
								>{m.status_eliminated({ locale: gameLanguage })}</span
							>
						</div>
					{/if}
				</div>
			{/each}
		</div>

		<!-- Action Bar -->
		<div class="mt-4 flex justify-center gap-4 bg-base-100 p-4 rounded-xl shadow-lg">
			<button class="btn btn-circle btn-outline">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-6 w-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
					/></svg
				>
			</button>
			<button class="btn btn-circle btn-outline">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-6 w-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
					/></svg
				>
			</button>
			<button class="btn btn-error px-8" disabled={!isDay}
				>{m.action_vote({ locale: gameLanguage })}</button
			>
		</div>
	</div>

	<!-- Sidebar -->
	<div class="w-full lg:w-80 bg-base-100 border-l border-base-300 flex flex-col h-[50vh] lg:h-auto">
		<!-- Role Card -->
		<div class="p-4 border-b border-base-300">
			<div
				class="card w-full bg-neutral text-neutral-content shadow-xl cursor-pointer group perspective"
				on:mouseenter={() => (roleRevealed = true)}
				on:mouseleave={() => (roleRevealed = false)}
			>
				<div class="card-body items-center text-center p-4 transition-all duration-500">
					<h3 class="card-title text-sm uppercase tracking-widest opacity-70">
						{m.role_card_title({ locale: gameLanguage })}
					</h3>
					{#if roleRevealed}
						<p class="text-2xl font-bold text-error" in:fade>
							{m.role_mafia({ locale: gameLanguage })}
						</p>
						<p class="text-xs">{m.role_mafia_desc({ locale: gameLanguage })}</p>
					{:else}
						<p class="text-2xl font-bold">{m.role_hover({ locale: gameLanguage })}</p>
					{/if}
				</div>
			</div>
		</div>

		<!-- Chat -->
		<div class="grow overflow-y-auto p-4 space-y-4 flex flex-col-reverse max-h-96">
			{#each [...messages].reverse() as msg (msg.id)}
				<div class="chat {msg.user === 'Me' ? 'chat-end' : 'chat-start'}">
					{#if !msg.isSystem && msg.user !== 'Me'}
						<div class="chat-header text-xs opacity-50 mb-1">{msg.user}</div>
					{/if}
					<div
						class="chat-bubble {msg.isSystem
							? 'chat-bubble-warning w-full text-center'
							: msg.user === 'Me'
								? 'chat-bubble-primary'
								: 'chat-bubble-secondary'}"
					>
						{msg.text}
					</div>
					{#if !msg.isSystem}
						<div class="chat-footer opacity-50 text-[10px] mt-1">
							{new Date(msg.timestamp).toLocaleTimeString([], {
								hour: '2-digit',
								minute: '2-digit'
							})}
						</div>
					{/if}
				</div>
			{/each}
		</div>

		<!-- Chat Input -->
		<div class="p-4 border-t border-base-300 flex items-center justify-between">
			<div class="join w-full">
				<input
					class="input input-bordered join-item w-full"
					placeholder={m.chat_placeholder()}
					bind:value={newMessage}
					on:keydown={(e) => e.key === 'Enter' && sendMessage()}
				/>
				<button class="btn btn-primary join-item" on:click={sendMessage}>{m.btn_send()}</button>
			</div>
		</div>
	</div>
</div>

<style>
	.perspective {
		perspective: 1000px;
	}
</style>
