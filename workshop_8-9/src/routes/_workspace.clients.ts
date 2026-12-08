import { createFileRoute } from "@tanstack/react-router";
import { ClientsList } from "../pages/Lists";

export const Route = createFileRoute("/_workspace/clients")({
	component: ClientsList,
});
