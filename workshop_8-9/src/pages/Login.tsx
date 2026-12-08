import { fieldAttributes } from "../components/ui/field-attributes";
import type { JSX } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Navigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { button, ErrorNotice, Field, panel } from "../components/ui/controls";
import { loginSchema, type LoginInput, useLogin } from "../features/login";
import { useAuth } from "../store/auth";

export function Login(): JSX.Element {
	const { token, expired } = useAuth();
	const login = useLogin();
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<LoginInput>({
		resolver: zodResolver(loginSchema),
		defaultValues: { email: "", password: "" },
	});

	if (token) return <Navigate replace to="/" />;

	return (
		<main className="grid min-h-screen place-items-center p-5">
			<section className={`${panel} w-full max-w-md p-8`}>
				<p className="font-semibold text-blue-800">Агентство нерухомості</p>
				<h1 className="mt-2 text-3xl font-bold tracking-tight">
					Вхід до кабінету
				</h1>
				{expired && (
					<p className="mt-4 text-sm text-slate-700" role="status">
						Термін дії сеансу минув. Увійдіть знову.
					</p>
				)}
				<form
					noValidate
					className="mt-6 space-y-5"
					onSubmit={handleSubmit(async (values) => {
						try {
							await login.mutateAsync(values);
						} catch {
							// The mutation exposes the error to the form.
						}
					})}
				>
					<Field
						error={errors.email?.message}
						label="Електронна пошта"
						name="email"
					>
						<input
							{...register("email")}
							{...fieldAttributes("email", errors.email?.message)}
							autoComplete="username"
							type="email"
						/>
					</Field>
					<Field
						error={errors.password?.message}
						label="Пароль"
						name="password"
					>
						<input
							{...register("password")}
							{...fieldAttributes("password", errors.password?.message)}
							autoComplete="current-password"
							type="password"
						/>
					</Field>
					{login.error && <ErrorNotice error={login.error} />}
					<button
						className={`${button} w-full`}
						disabled={login.isPending || isSubmitting}
						type="submit"
					>
						{login.isPending ? "Вхід…" : "Увійти"}
					</button>
				</form>
			</section>
		</main>
	);
}
