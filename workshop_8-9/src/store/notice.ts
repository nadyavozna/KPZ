import { create } from "zustand";

export const useNotice = create<{
	message: string;
	setMessage: (message: string) => void;
}>((set) => ({
	message: "",
	setMessage: (message): void => {
		set({ message });
	},
}));
