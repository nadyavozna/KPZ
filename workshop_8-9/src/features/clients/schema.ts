import { z } from "zod";

const required = (max: number): z.ZodString =>
	z
		.string()
		.trim()
		.min(1, "Заповніть це поле.")
		.max(max, `Щонайбільше ${max} символів.`);

export const clientSchema = z.object({
	fullname: required(70),
	passportnum: required(13),
	address: required(100),
	email: z
		.string()
		.trim()
		.max(60, "Щонайбільше 60 символів.")
		.pipe(z.email("Введіть коректну електронну адресу.")),
	phone: required(13),
});

export type ClientInput = z.infer<typeof clientSchema>;
export type Client = ClientInput & { id: number };
