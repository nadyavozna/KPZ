import { createFileRoute } from "@tanstack/react-router";
import { ClientEditor } from "../pages/ClientEditor";

export const Route = createFileRoute("/_workspace/clients_/new")({
	component: () => <ClientEditor />,
});
