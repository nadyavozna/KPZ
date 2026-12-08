import { createFileRoute } from "@tanstack/react-router";
import type { JSX } from "react";
import { ClientEditor } from "../pages/ClientEditor";

export const Route = createFileRoute("/_workspace/clients_/$clientId")({
	component: function ClientPage(): JSX.Element {
		const { clientId } = Route.useParams();
		return <ClientEditor id={clientId} />;
	},
});
