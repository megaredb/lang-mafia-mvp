export interface Room {
	id: string;
	name: string;
	language: 'en' | 'es' | 'de' | 'uk';
	level: 'A2' | 'B1' | 'C1';
	host: string;
	players: number;
	maxPlayers: number;
}

export interface ChatMessage {
	id: string;
	user: string;
	text: string;
	timestamp: number;
	isSystem?: boolean;
}

export const mockRooms: Room[] = [
	{
		id: '1',
		name: 'Spanish B1 Practice',
		language: 'es',
		level: 'B1',
		host: 'Maria',
		players: 4,
		maxPlayers: 6
	},
	{
		id: '2',
		name: 'Deutsch für Anfänger',
		language: 'de',
		level: 'A2',
		host: 'Hans',
		players: 2,
		maxPlayers: 6
	},
	{
		id: '3',
		name: 'English Conversation Club',
		language: 'en',
		level: 'C1',
		host: 'John',
		players: 5,
		maxPlayers: 8
	},
	{
		id: '4',
		name: 'Українська Мафія',
		language: 'uk',
		level: 'B1',
		host: 'Oksana',
		players: 3,
		maxPlayers: 6
	}
];

export const mockChatMessages: ChatMessage[] = [
	{
		id: '1',
		user: 'System',
		text: 'Welcome to the game! Night falls...',
		timestamp: Date.now() - 100000,
		isSystem: true
	},
	{
		id: '2',
		user: 'Maria',
		text: 'Hola a todos! Who is the mafia?',
		timestamp: Date.now() - 60000
	},
	{
		id: '3',
		user: 'Hans',
		text: 'I think it is John.',
		timestamp: Date.now() - 30000
	}
];
