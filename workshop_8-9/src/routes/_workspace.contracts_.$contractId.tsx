import { createFileRoute } from "@tanstack/react-router";
import type { JSX } from "react";
import { ContractEditor } from "../pages/ContractEditor";

export const Route = createFileRoute("/_workspace/contracts_/$contractId")({
	component: function ContractPage(): JSX.Element {
		const { contractId } = Route.useParams();
		return <ContractEditor id={contractId} />;
	},
});
