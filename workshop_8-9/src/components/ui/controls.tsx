import type { JSX, ReactNode } from "react";

export const button =
	"inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50";
export const secondary =
	"inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50";
export const input =
	"mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 aria-invalid:border-red-600";
export const panel = "rounded-xl border border-slate-200 bg-white shadow-sm";

export function Field({
	name,
	label,
	error,
	children,
}: {
	name: string;
	label: string;
	error?: string;
	children: ReactNode;
}): JSX.Element {
	return (
		<div>
			<label className="text-sm font-semibold text-slate-700" htmlFor={name}>
				{label}
			</label>
			{children}
			{error && (
				<p className="mt-1 text-sm text-red-700" id={`${name}-error`}>
					{error}
				</p>
			)}
		</div>
	);
}

export function Loading(): JSX.Element {
	return (
		<p className="flex items-center gap-3 py-4 text-slate-600" role="status">
			<span
				aria-hidden="true"
				className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-blue-700"
			/>
			Завантаження…
		</p>
	);
}

export function ErrorNotice({
	error,
	retry,
}: {
	error: Error;
	retry?: () => void;
}): JSX.Element {
	return (
		<div
			className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
			role="alert"
		>
			{error.message}
			{retry && (
				<button className="ml-3 underline" type="button" onClick={retry}>
					Повторити
				</button>
			)}
		</div>
	);
}

export function FormActions({
	pending,
	disabled = false,
	cancel,
}: {
	pending: boolean;
	disabled?: boolean;
	cancel: ReactNode;
}): JSX.Element {
	return (
		<div className="flex flex-wrap gap-3">
			<button className={button} disabled={pending || disabled} type="submit">
				{pending ? "Збереження…" : "Зберегти"}
			</button>
			{cancel}
		</div>
	);
}
