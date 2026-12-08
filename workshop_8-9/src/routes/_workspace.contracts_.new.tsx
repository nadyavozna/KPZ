import { createFileRoute } from "@tanstack/react-router";
import { ContractEditor } from "../pages/ContractEditor";

export const Route = createFileRoute("/_workspace/contracts_/new")({
	component: () => <ContractEditor />,
});
