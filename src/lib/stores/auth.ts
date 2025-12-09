import { writable } from 'svelte/store';

export interface User {
	name: string;
	avatar: string;
	language: string;
	role: 'user' | 'admin';
}

function createAuthStore() {
	const { subscribe, set, update } = writable<{
		isLoggedIn: boolean;
		user: User | null;
	}>({
		isLoggedIn: false,
		user: null
	});

	return {
		subscribe,
		login: (name: string = 'Bob') =>
			set({
				isLoggedIn: true,
				user: {
					name,
					avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
					language: 'en',
					role: 'user'
				}
			}),
		logout: () => set({ isLoggedIn: false, user: null }),
		updateLanguage: (lang: string) =>
			update((state) => {
				if (state.user) {
					return { ...state, user: { ...state.user, language: lang } };
				}
				return state;
			})
	};
}

export const auth = createAuthStore();
