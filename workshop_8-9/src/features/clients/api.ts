import { recordQueries } from "../records";
import type { Client, ClientInput } from "./schema";

export const clients = recordQueries<Client, ClientInput>("clients");
