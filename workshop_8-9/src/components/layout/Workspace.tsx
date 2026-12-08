import type { JSX } from "react";
import { Link, Navigate, Outlet } from "@tanstack/react-router";
import { useAuth } from "../../store/auth";
import { useNotice } from "../../store/notice";
import { Brand } from "./Brand";

const links = [
	{ to: "/", label: "Головна" },
	{ to: "/clients", label: "Клієнти" },
	{ to: "/contracts", label: "Договори" },
] as const;

export function Workspace(): JSX.Element {
	const { token, signOut } = useAuth();
	const { message, setMessage } = useNotice();

	if (!token) return <Navigate replace to="/login" />;

	return (
		<div className="min-h-screen lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
			<aside className="flex flex-col border-b border-sky-200 bg-sky-100 px-5 py-6 text-sky-950 lg:border-r lg:border-b-0 lg:sticky lg:top-0 lg:h-screen">
				<Link className="mb-6 block px-3 lg:mb-10" to="/">
					<Brand />
				</Link>
				<nav
					aria-label="Основна навігація"
					className="flex flex-wrap gap-1 lg:flex-col"
				>
					{links.map(({ to, label }) => (
						<Link
							key={to}
							activeOptions={{ exact: to === "/" }}
							className="rounded-lg px-3 py-2.5 text-sm font-medium text-sky-950 hover:bg-sky-200"
							to={to}
							activeProps={{
								className: "bg-yellow-200 font-semibold hover:bg-yellow-300",
								"aria-current": "page",
							}}
							onClick={() => {
								setMessage("");
							}}
						>
							{label}
						</Link>
					))}
				</nav>
				<button
					className="mt-4 rounded-lg px-3 py-2.5 text-left text-sm text-sky-950 hover:bg-sky-200 lg:mt-auto"
					type="button"
					onClick={() => {
						setMessage("");
						signOut();
					}}
				>
					Вийти
				</button>
			</aside>
			<main className="w-full max-w-7xl min-w-0 px-5 py-8 sm:px-9 lg:py-12">
				{message && (
					<div className="mb-6 flex items-center justify-between gap-4 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-900">
						<p role="status">{message}</p>
						<button
							className="underline"
							type="button"
							onClick={() => {
								setMessage("");
							}}
						>
							Закрити
						</button>
					</div>
				)}
				<Outlet />
			</main>
		</div>
	);
}
