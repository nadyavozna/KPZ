import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Contract } from 'orm/entities/contracts/Contract';
import { Client } from 'orm/entities/clients/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { timec, client_id, code_id, status, budget, locationrealty, typerealty } = req.body;

  const contractRepository = getRepository(Contract);
  const clientRepository = getRepository(Client);

  try {
    const client = await clientRepository.findOne(client_id);

    if (!client) {
      const customError = new CustomError(404, 'General', `Client with id:${client_id} not found.`, ['Client not found.']);
      return next(customError);
    }

    const contract = contractRepository.create({
      timec: new Date(timec),
      client,
      code_id,
      status,
      budget,
      locationrealty,
      typerealty,
    });

    await contractRepository.save(contract);

    res.customSuccess(201, 'Contract successfully created.', contract);
  } catch (err) {
    const customError = new CustomError(400, 'Raw', `Contract can't be created.`, null, err);
    return next(customError);
  }
};
