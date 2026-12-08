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
import {
	clientSchema,
	type Client,
	type ClientInput,
} from "../features/clients/schema";
import { useNotice } from "../store/notice";

const fields = [
	"fullname",
	"passportnum",
	"address",
	"email",
	"phone",
] as const;

function ClientForm({ record }: { record?: Client }): JSX.Element {
	const navigate = useNavigate();
	const setMessage = useNotice((state) => state.setMessage);
	const save = clients.useSave(record?.id);
	const remove = clients.useDelete();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<ClientInput>({
		resolver: zodResolver(clientSchema),
		defaultValues: record ?? {
			fullname: "",
			passportnum: "",
			address: "",
			email: "",
			phone: "",
		},
	});
	const pending = isSubmitting || save.isPending || remove.isPending;

	const onSubmit = handleSubmit(async (values) => {
		try {
			await save.mutateAsync(values);
			setMessage(record ? "Клієнта оновлено." : "Клієнта додано.");
			await navigate({ to: "/clients" });
		} catch (error) {
			showFieldErrors(error, fields, setError);
		}
	});

	async function onDelete(): Promise<void> {
		if (!record || !globalThis.confirm(`Видалити запис №${record.id}?`)) return;
		try {
			await remove.mutateAsync(record.id);
			setMessage("Клієнта видалено.");
			await navigate({ to: "/clients" });
		} catch {
			// The mutation exposes the error to the form.
		}
	}

	return (
		<>
			<header className="mb-7 flex flex-wrap items-center justify-between gap-4">
				<h1 className="text-3xl font-bold tracking-tight">
					{record ? `Клієнт №${record.id}` : "Додати клієнта"}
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
				<fieldset className="grid gap-5 sm:grid-cols-2" disabled={pending}>
					<Field error={errors.fullname?.message} label="ПІБ" name="fullname">
						<input
							{...register("fullname")}
							{...fieldAttributes("fullname", errors.fullname?.message)}
							type="text"
						/>
					</Field>
					<Field
						error={errors.passportnum?.message}
						label="Номер паспорта"
						name="passportnum"
					>
						<input
							{...register("passportnum")}
							{...fieldAttributes("passportnum", errors.passportnum?.message)}
							type="text"
						/>
					</Field>
					<Field error={errors.address?.message} label="Адреса" name="address">
						<input
							{...register("address")}
							{...fieldAttributes("address", errors.address?.message)}
							type="text"
						/>
					</Field>
					<Field
						error={errors.email?.message}
						label="Електронна пошта"
						name="email"
					>
						<input
							{...register("email")}
							{...fieldAttributes("email", errors.email?.message)}
							type="email"
						/>
					</Field>
					<Field error={errors.phone?.message} label="Телефон" name="phone">
						<input
							{...register("phone")}
							{...fieldAttributes("phone", errors.phone?.message)}
							type="tel"
						/>
					</Field>
				</fieldset>
				{save.error && <ErrorNotice error={save.error} />}
				{remove.error && <ErrorNotice error={remove.error} />}
				<FormActions
					pending={pending}
					cancel={
						<Link className={secondary} to="/clients">
							До списку
						</Link>
					}
				/>
			</form>
		</>
	);
}

export function ClientEditor({ id }: { id?: string }): JSX.Element {
	const numericId = id && /^[1-9]\d*$/.test(id) ? Number(id) : undefined;
	const record = clients.useDetail(numericId);
	if (id === undefined) return <ClientForm />;
	if (!/^[1-9]\d*$/.test(id) || Number(id) > 2_147_483_647) {
		return <ErrorNotice error={new Error("Некоректний номер запису.")} />;
	}
	if (record.isPending) return <Loading />;
	if (record.error)
		return (
			<ErrorNotice error={record.error} retry={() => void record.refetch()} />
		);
	return <ClientForm key={record.data.id} record={record.data} />;
}
