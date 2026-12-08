import { recordQueries } from "../records";
import type { Contract, ContractInput } from "./schema";

export const contracts = recordQueries<Contract, ContractInput>("contracts");
