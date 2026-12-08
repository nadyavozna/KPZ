import { Link } from "@tanstack/react-router";
import type { JSX, ReactNode } from "react";
import { button, ErrorNotice, Loading, panel } from "../components/ui/controls";
import { clients } from "../features/clients/api";
import { contracts } from "../features/contracts/api";

function RecordsTable({
	headers,
	rows,
	empty,
}: {
	headers: Array<string>;
	rows: Array<{ id: number; cells: Array<ReactNode> }>;
	empty: string;
}): JSX.Element {
	if (!rows.length)
		return <p className={`${panel} p-6 text-slate-600`}>{empty}</p>;
	return (
		<div className={`${panel} overflow-x-auto`}>
			<table className="w-full min-w-max text-left text-sm">
				<thead className="bg-slate-100 text-slate-700">
					<tr>
						{headers.map((header) => (
							<th
								key={header}
								className="px-5 py-3.5 font-semibold"
								scope="col"
							>
								{header}
							</th>
						))}
					</tr>
				</thead>
				<tbody className="divide-y divide-slate-200">
					{rows.map(({ id, cells }) => (
						<tr key={id} className="hover:bg-slate-50">
							{headers.map((header, index) => (
								<td key={header} className="px-5 py-3.5">
									{cells[index]}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export function ClientsList(): JSX.Element {
	const query = clients.useList();
	return (
		<>
			<header className="mb-7 flex flex-wrap items-center justify-between gap-4">
				<h1 className="text-3xl font-bold tracking-tight">Клієнти</h1>
				<Link className={button} to="/clients/new">
					Додати клієнта
				</Link>
			</header>
			{query.isPending && <Loading />}
			{query.error && (
				<ErrorNotice error={query.error} retry={() => void query.refetch()} />
			)}
			{query.data && (
				<RecordsTable
					empty="Клієнтів ще немає."
					headers={["№", "ПІБ", "Електронна пошта", "Телефон", "Дії"]}
					rows={query.data.map((row) => ({
						id: row.id,
						cells: [
							row.id,
							row.fullname,
							row.email,
							row.phone,
							<Link
								aria-label={`Відкрити клієнта №${row.id}`}
								className="font-semibold text-blue-800 hover:underline"
								params={{ clientId: String(row.id) }}
								to="/clients/$clientId"
							>
								Відкрити
							</Link>,
						],
					}))}
				/>
			)}
		</>
	);
}

const dateFormat = new Intl.DateTimeFormat("uk-UA", { timeZone: "UTC" });
const amountFormat = new Intl.NumberFormat("uk-UA", {
	maximumFractionDigits: 2,
});

export function ContractsList(): JSX.Element {
	const query = contracts.useList();
	return (
		<>
			<header className="mb-7 flex flex-wrap items-center justify-between gap-4">
				<h1 className="text-3xl font-bold tracking-tight">Договори</h1>
				<Link className={button} to="/contracts/new">
					Додати договір
				</Link>
			</header>
			{query.isPending && <Loading />}
			{query.error && (
				<ErrorNotice error={query.error} retry={() => void query.refetch()} />
			)}
			{query.data && (
				<RecordsTable
					empty="Договорів ще немає."
					headers={["№", "Дата", "Клієнт", "Статус", "Бюджет", "Дії"]}
					rows={query.data.map((row) => ({
						id: row.id,
						cells: [
							row.id,
							dateFormat.format(new Date(row.timec)),
							row.client?.fullname ?? `№${row.client_id}`,
							row.status,
							amountFormat.format(row.budget),
							<Link
								aria-label={`Відкрити договір №${row.id}`}
								className="font-semibold text-blue-800 hover:underline"
								params={{ contractId: String(row.id) }}
								to="/contracts/$contractId"
							>
								Відкрити
							</Link>,
						],
					}))}
				/>
			)}
		</>
	);
}
