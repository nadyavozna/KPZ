import { Contract } from 'orm/entities/contracts/Contract';
import { ClientResponseDTO } from './ClientResponseDTO';

export class ContractResponseDTO {
  id: number;
  timec: Date;
  client_id: number;
  client: ClientResponseDTO;
  code_id: number;
  status: string;
  budget: number;
  locationrealty: string;
  typerealty: string;

  constructor(contract: Contract) {
    this.id = contract.id;
    this.timec = contract.timec;
    this.client_id = contract.client_id;
    this.client = contract.client
      ? new ClientResponseDTO(contract.client)
      : null;
    this.code_id = contract.code_id;
    this.status = contract.status;
    this.budget = contract.budget;
    this.locationrealty = contract.locationrealty;
    this.typerealty = contract.typerealty;
  }
}
