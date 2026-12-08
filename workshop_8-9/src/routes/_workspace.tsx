import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "../components/layout/Workspace";

export const Route = createFileRoute("/_workspace")({ component: Workspace });
