import type { JSX } from "react";
import logo from "../../assets/key-and-nest.png";

export function Brand(): JSX.Element {
	return (
		<div>
			<div className="inline-flex max-w-full rounded-lg border border-yellow-300 bg-yellow-200 px-3 py-2.5">
				<img
					alt="Key&Nest"
					className="h-auto w-40"
					height={68}
					src={logo}
					width={387}
				/>
			</div>
			<p className="mt-2 text-sm font-medium text-sky-950">
				Агентство нерухомості
			</p>
		</div>
	);
}
