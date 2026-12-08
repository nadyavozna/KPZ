import { getRepository } from 'typeorm';

import { Contract } from 'orm/entities/contracts/Contract';
import { Client } from 'orm/entities/clients/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export class ContractService {
  private contractRepository = getRepository(Contract);
  private clientRepository = getRepository(Client);

  async create(data: any): Promise<Contract> {
    const client = await this.clientRepository.findOne(data.client_id);

    if (!client) {
      throw new CustomError(404, 'General', `Client with id:${data.client_id} not found.`, ['Client not found.']);
    }

    const contract = this.contractRepository.create({
      timec: new Date(data.timec),
      client,
      code_id: data.code_id,
      status: data.status,
      budget: data.budget,
      locationrealty: data.locationrealty,
      typerealty: data.typerealty,
    });

    await this.contractRepository.save(contract);
    return contract;
  }

  async findAll(): Promise<Contract[]> {
    return this.contractRepository.find({
      relations: ['client'],
    });
  }

  async findOne(id: string): Promise<Contract> {
    const contract = await this.contractRepository.findOne({
      where: { id },
      relations: ['client'],
    });

    if (!contract) {
      throw new CustomError(404, 'General', `Contract with id:${id} not found.`, ['Contract not found.']);
    }

    return contract;
  }

  async update(id: string, data: any): Promise<void> {
    const contract = await this.findOne(id);
    const client = await this.clientRepository.findOne(data.client_id);

    if (!client) {
      throw new CustomError(404, 'General', `Client with id:${data.client_id} not found.`, ['Client not found.']);
    }

    contract.timec = new Date(data.timec);
    contract.client = client;
    contract.code_id = data.code_id;
    contract.status = data.status;
    contract.budget = data.budget;
    contract.locationrealty = data.locationrealty;
    contract.typerealty = data.typerealty;

    try {
      await this.contractRepository.save(contract);
    } catch (err) {
      throw new CustomError(409, 'Raw', `Contract with id:${id} can't be saved.`, null, err);
    }
  }

  async delete(id: string): Promise<void> {
    const contract = await this.findOne(id);

    try {
      await this.contractRepository.remove(contract);
    } catch (err) {
      throw new CustomError(409, 'Raw', `Contract with id:${id} can't be deleted.`, null, err);
    }
  }
}
