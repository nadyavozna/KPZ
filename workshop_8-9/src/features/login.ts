import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { z } from "zod";
import { api, type ApiResponse } from "../lib/axios";
import { useAuth } from "../store/auth";

export const loginSchema = z.object({
	email: z.string().trim().pipe(z.email("Введіть коректну електронну адресу.")),
	password: z.string().min(1, "Введіть пароль."),
});
export type LoginInput = z.infer<typeof loginSchema>;

export function useLogin(): UseMutationResult<void, Error, LoginInput> {
	return useMutation({
		mutationFn: async (input: LoginInput) => {
			const response = await api.post<ApiResponse<string>>(
				"/auth/login",
				input
			);
			useAuth.getState().setToken(response.data.data);
		},
		gcTime: 0,
	});
}
