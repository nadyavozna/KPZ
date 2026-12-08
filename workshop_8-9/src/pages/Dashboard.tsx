import type { JSX } from "react";
import { Link } from "@tanstack/react-router";
import { panel } from "../components/ui/controls";

export function Dashboard(): JSX.Element {
	return (
		<>
			<h1 className="text-3xl font-bold tracking-tight">Головна</h1>
			<p className="mt-2 text-slate-600">
				Керуйте картками клієнтів і договорами агентства.
			</p>
			<div className="mt-8 grid gap-5 sm:grid-cols-2">
				<Link className={`${panel} p-6 hover:border-blue-500`} to="/clients">
					<h2 className="text-xl font-semibold text-blue-800">Клієнти</h2>
					<p className="mt-2 text-sm text-slate-600">
						Перегляд і редагування карток клієнтів.
					</p>
				</Link>
				<Link className={`${panel} p-6 hover:border-blue-500`} to="/contracts">
					<h2 className="text-xl font-semibold text-blue-800">Договори</h2>
					<p className="mt-2 text-sm text-slate-600">
						Облік договорів та їхніх умов.
					</p>
				</Link>
			</div>
		</>
	);
}
