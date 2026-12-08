import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "../../lib/axios";

export function showFieldErrors<T extends FieldValues>(
	error: unknown,
	fields: ReadonlyArray<Path<T>>,
	setError: UseFormSetError<T>
): void {
	if (!(error instanceof ApiError)) return;
	for (const field of fields) {
		if (error.fields.includes(field)) {
			setError(field, {
				type: "server",
				message: "Сервер відхилив це значення. Перевірте поле.",
			});
		}
	}
}
