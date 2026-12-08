import { z } from "zod";
import type { Client } from "../clients/schema";

const required = (max: number): z.ZodString =>
	z
		.string()
		.trim()
		.min(1, "Заповніть це поле.")
		.max(max, `Щонайбільше ${max} символів.`);

const identifier = z
	.number({ error: "Вкажіть цілий додатний код." })
	.int("Вкажіть цілий додатний код.")
	.min(1, "Вкажіть цілий додатний код.")
	.max(2_147_483_647, "Код завеликий.");

export const contractSchema = z.object({
	timec: z.iso.date("Вкажіть коректну дату."),
	// The REST DTO uses the original database field names.
	// eslint-disable-next-line camelcase
	client_id: identifier,
	// eslint-disable-next-line camelcase
	code_id: identifier,
	status: required(20),
	budget: z
		.number({ error: "Вкажіть суму." })
		.positive("Сума має бути додатною.")
		.max(3.4028234e38, "Сума завелика."),
	locationrealty: required(100),
	typerealty: required(35),
});

export type ContractInput = z.infer<typeof contractSchema>;
export type Contract = ContractInput & { id: number; client: Client | null };
