import { create } from "zustand";

interface AuthState {
	token: string | null;
	expired: boolean;
	setToken: (token: string) => void;
	signOut: (expired?: boolean) => void;
}

let expirationTimer: ReturnType<typeof setTimeout> | undefined;

export const useAuth = create<AuthState>((set, get) => ({
	token: null,
	expired: false,
	setToken: (value): void => {
		const token = value.replace(/^Bearer\s+/i, "").trim();
		const encoded = token.split(".")[1];
		if (!encoded) throw new Error("Некоректний токен у відповіді сервера.");
		const { exp } = JSON.parse(
			atob(encoded.replace(/-/g, "+").replace(/_/g, "/"))
		) as { exp?: number };
		const ttl = (exp ?? 0) * 1000 - Date.now();
		if (ttl <= 0) throw new Error("Сервер повернув прострочений токен.");
		clearTimeout(expirationTimer);
		expirationTimer = setTimeout(() => {
			get().signOut(true);
		}, ttl);
		set({ token, expired: false });
	},
	signOut: (expired = false): void => {
		clearTimeout(expirationTimer);
		set({ token: null, expired });
	},
}));
