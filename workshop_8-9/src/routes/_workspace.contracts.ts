import { createFileRoute } from "@tanstack/react-router";
import { ContractsList } from "../pages/Lists";

export const Route = createFileRoute("/_workspace/contracts")({
	component: ContractsList,
});
