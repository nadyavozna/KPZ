import axios from "axios";
import { useAuth } from "../store/auth";

export interface ApiResponse<T> {
	message: string;
	data: T;
}

export class ApiError extends Error {
	public constructor(
		message: string,
		public readonly fields: Array<string> = []
	) {
		super(message);
		this.name = "ApiError";
	}
}

export const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4001/v1",
	headers: { Accept: "application/json", "Content-Type": "application/json" },
	timeout: 12_000,
});

api.interceptors.request.use((request) => {
	const { token } = useAuth.getState();
	if (token && request.url !== "/auth/login") {
		request.headers.set("Authorization", `Bearer ${token}`);
	}
	return request;
});

api.interceptors.response.use(undefined, (error: unknown) => {
	if (
		!axios.isAxiosError<{
			errorType?: string;
			errorsValidation?: Array<Record<string, string>>;
		}>(error)
	) {
		throw error instanceof Error
			? error
			: new ApiError("Не вдалося виконати запит.");
	}

	const status = error.response?.status;
	const fields =
		error.response?.data?.errorsValidation?.flatMap((field) =>
			Object.keys(field)
		) ?? [];
	const login = error.config?.url === "/auth/login";
	const { token, signOut } = useAuth.getState();
	if (
		status === 401 &&
		token &&
		error.config?.headers.get("Authorization") === `Bearer ${token}`
	) {
		signOut(true);
	}

	let message = "Сервер не зберіг зміни. Перевірте дані та повторіть спробу.";
	if (!status)
		message = "Сервер недоступний. Перевірте з’єднання та повторіть спробу.";
	else if (fields.length)
		message = "Сервер відхилив значення у виділених полях.";
	else if (login && status < 500)
		message = "Не вдалося увійти. Перевірте електронну пошту й пароль.";
	else if (status === 401) message = "Сеанс завершився. Увійдіть знову.";
	else if (status === 404) message = "Запис або пов’язаний клієнт відсутній.";
	else if (status === 409)
		message = "Зміна конфліктує з наявними даними. Перевірте пов’язані записи.";
	else if (status >= 500)
		message = "Помилка сервера. Повторіть спробу пізніше.";
	return Promise.reject(new ApiError(message, fields));
});
