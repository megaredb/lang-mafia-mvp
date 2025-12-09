<script lang="ts">
	import { auth } from '$lib/stores/auth';
	import { goto } from '$app/navigation';
	import { fade } from 'svelte/transition';
	import * as m from '$lib/paraglide/messages';

	function handleLogin(provider: string) {
		auth.login('Bob');
		goto('/dashboard');
	}
</script>

<div class="min-h-[80vh] flex items-center justify-center" in:fade>
	<div class="card w-96 bg-base-100 shadow-xl border border-base-300">
		<div class="card-body items-center text-center">
			<h2 class="card-title text-3xl mb-6 font-['Courier_New'] text-primary">{m.login_title()}</h2>
			<p class="mb-4 text-base-content/70">
				{m.login_subtitle()}
			</p>

			<div class="flex flex-col gap-3 w-full">
				<button class="btn btn-outline gap-2" on:click={() => handleLogin('Google')}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-5 w-5"
						viewBox="0 0 24 24"
						fill="currentColor"
						><path
							d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z"
						/></svg
					>
					{m.login_google()}
				</button>
				<button class="btn btn-outline btn-primary gap-2" on:click={() => handleLogin('Facebook')}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-5 w-5"
						viewBox="0 0 24 24"
						fill="currentColor"
						><path
							d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
						/></svg
					>
					{m.login_facebook()}
				</button>
			</div>

			<div class="divider">{m.login_or()}</div>

			<fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
				<legend class="fieldset-legend">{m.login_legend()}</legend>

				<label class="label">{m.login_email()}</label>
				<input type="email" class="input" placeholder={m.login_email()} />

				<label class="label">{m.login_password()}</label>
				<input type="password" class="input" placeholder={m.login_password()} />

				<button class="btn btn-neutral mt-4" on:click={() => handleLogin('Guest')}
					>{m.login_submit()}</button
				>
			</fieldset>
		</div>
	</div>
</div>
