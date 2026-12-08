import { fieldAttributes } from "../components/ui/field-attributes";
import type { JSX } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import {
	ErrorNotice,
	Field,
	FormActions,
	Loading,
	panel,
	secondary,
} from "../components/ui/controls";
import { showFieldErrors } from "../components/ui/server-errors";
import { clients } from "../features/clients/api";
import { contracts } from "../features/contracts/api";
import {
	contractSchema,
	type Contract,
	type ContractInput,
} from "../features/contracts/schema";
import { useNotice } from "../store/notice";

const fields = [
	"timec",
	"client_id",
	"code_id",
	"status",
	"budget",
	"locationrealty",
	"typerealty",
] as const;

function ContractForm({ record }: { record?: Contract }): JSX.Element {
	const navigate = useNavigate();
	const setMessage = useNotice((state) => state.setMessage);
	const save = contracts.useSave(record?.id);
	const remove = contracts.useDelete();
	const options = clients.useList();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<ContractInput>({
		resolver: zodResolver(contractSchema),
		defaultValues: record
			? { ...record, timec: record.timec.slice(0, 10) }
			: {
					timec: "",
					status: "",
					locationrealty: "",
					typerealty: "",
				},
	});
	const pending = isSubmitting || save.isPending || remove.isPending;

	const onSubmit = handleSubmit(async (values) => {
		try {
			if (!options.data?.some((client) => client.id === values.client_id)) {
				setError("client_id", {
					type: "validate",
					message: "Оберіть наявного клієнта.",
				});
				return;
			}
			const timec = record?.timec.startsWith(values.timec)
				? record.timec
				: values.timec;
			await save.mutateAsync({ ...values, timec });
			setMessage(record ? "Договір оновлено." : "Договір додано.");
			await navigate({ to: "/contracts" });
		} catch (error) {
			showFieldErrors(error, fields, setError);
		}
	});

	async function onDelete(): Promise<void> {
		if (!record || !globalThis.confirm(`Видалити запис №${record.id}?`)) return;
		try {
			await remove.mutateAsync(record.id);
			setMessage("Договір видалено.");
			await navigate({ to: "/contracts" });
		} catch {
			// The mutation exposes the error to the form.
		}
	}

	return (
		<>
			<header className="mb-7 flex flex-wrap items-center justify-between gap-4">
				<h1 className="text-3xl font-bold tracking-tight">
					{record ? `Договір №${record.id}` : "Додати договір"}
				</h1>
				{record && (
					<button
						className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
						disabled={pending}
						type="button"
						onClick={() => void onDelete()}
					>
						{remove.isPending ? "Видалення…" : "Видалити"}
					</button>
				)}
			</header>
			<form
				noValidate
				className={`${panel} max-w-4xl space-y-6 p-5 sm:p-7`}
				onSubmit={onSubmit}
			>
				{options.isPending && <Loading />}
				{options.error && (
					<ErrorNotice
						error={options.error}
						retry={() => void options.refetch()}
					/>
				)}
				{options.data?.length === 0 && (
					<p className="text-sm text-slate-600">
						Додайте клієнта, щоб створити договір.
					</p>
				)}
				<fieldset className="grid gap-5 sm:grid-cols-2" disabled={pending}>
					<Field
						error={errors.timec?.message}
						label="Дата договору"
						name="timec"
					>
						<input
							{...register("timec")}
							{...fieldAttributes("timec", errors.timec?.message)}
							type="date"
						/>
					</Field>
					<Field
						error={errors.client_id?.message}
						label="Клієнт"
						name="client_id"
					>
						<select
							{...register("client_id", { setValueAs: Number })}
							{...fieldAttributes("client_id", errors.client_id?.message)}
						>
							<option value="">Оберіть клієнта</option>
							{options.data?.map((client) => (
								<option key={client.id} value={client.id}>
									{client.fullname} (№{client.id})
								</option>
							))}
						</select>
					</Field>
					<Field
						error={errors.code_id?.message}
						label="Код співробітника"
						name="code_id"
					>
						<input
							{...register("code_id", { valueAsNumber: true })}
							{...fieldAttributes("code_id", errors.code_id?.message)}
							step="1"
							type="number"
						/>
						<p className="mt-1 text-sm text-slate-600">
							Вкажіть наявний код співробітника агентства.
						</p>
					</Field>
					<Field error={errors.status?.message} label="Статус" name="status">
						<input
							{...register("status")}
							{...fieldAttributes("status", errors.status?.message)}
							type="text"
						/>
					</Field>
					<Field error={errors.budget?.message} label="Бюджет" name="budget">
						<input
							{...register("budget", { valueAsNumber: true })}
							{...fieldAttributes("budget", errors.budget?.message)}
							step="any"
							type="number"
						/>
					</Field>
					<Field
						error={errors.locationrealty?.message}
						label="Розташування нерухомості"
						name="locationrealty"
					>
						<input
							{...register("locationrealty")}
							{...fieldAttributes(
								"locationrealty",
								errors.locationrealty?.message
							)}
							type="text"
						/>
					</Field>
					<Field
						error={errors.typerealty?.message}
						label="Тип нерухомості"
						name="typerealty"
					>
						<input
							{...register("typerealty")}
							{...fieldAttributes("typerealty", errors.typerealty?.message)}
							type="text"
						/>
					</Field>
				</fieldset>
				{save.error && <ErrorNotice error={save.error} />}
				{remove.error && <ErrorNotice error={remove.error} />}
				<FormActions
					disabled={!options.data?.length}
					pending={pending}
					cancel={
						<Link className={secondary} to="/contracts">
							До списку
						</Link>
					}
				/>
			</form>
		</>
	);
}

export function ContractEditor({ id }: { id?: string }): JSX.Element {
	const numericId = id && /^[1-9]\d*$/.test(id) ? Number(id) : undefined;
	const record = contracts.useDetail(numericId);
	if (id === undefined) return <ContractForm />;
	if (!/^[1-9]\d*$/.test(id) || Number(id) > 2_147_483_647) {
		return <ErrorNotice error={new Error("Некоректний номер запису.")} />;
	}
	if (record.isPending) return <Loading />;
	if (record.error)
		return (
			<ErrorNotice error={record.error} retry={() => void record.refetch()} />
		);
	return <ContractForm key={record.data.id} record={record.data} />;
}
