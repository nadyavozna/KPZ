import { input } from "./controls";

export function fieldAttributes(
	name: string,
	error?: string
): {
	id: string;
	className: string;
	"aria-invalid": boolean;
	"aria-describedby": string | undefined;
} {
	return {
		id: name,
		className: input,
		"aria-invalid": Boolean(error),
		"aria-describedby": error ? `${name}-error` : undefined,
	};
}
