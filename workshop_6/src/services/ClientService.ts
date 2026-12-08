import { getRepository } from 'typeorm';

import { Client } from 'orm/entities/clients/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export class ClientService {
  private clientRepository = getRepository(Client);

  async create(data: Partial<Client>): Promise<Client> {
    const client = this.clientRepository.create(data);
    await this.clientRepository.save(client);
    return client;
  }

  async findAll(): Promise<Client[]> {
    return this.clientRepository.find();
  }

  async findOne(id: string): Promise<Client> {
    const client = await this.clientRepository.findOne({ where: { id } });

    if (!client) {
      throw new CustomError(404, 'General', `Client with id:${id} not found.`, ['Client not found.']);
    }

    return client;
  }

  async update(id: string, data: Partial<Client>): Promise<void> {
    const client = await this.findOne(id);

    Object.assign(client, data);

    try {
      await this.clientRepository.save(client);
    } catch (err) {
      throw new CustomError(409, 'Raw', `Client '${client.fullname}' can't be saved.`, null, err);
    }
  }

  async delete(id: string): Promise<void> {
    const client = await this.findOne(id);

    try {
      await this.clientRepository.remove(client);
    } catch (err) {
      throw new CustomError(409, 'Raw', `Client with id:${id} can't be deleted.`, null, err);
    }
  }
}
