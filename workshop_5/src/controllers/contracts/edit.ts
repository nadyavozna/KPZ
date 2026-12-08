import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Contract } from 'orm/entities/contracts/Contract';
import { Client } from 'orm/entities/clients/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const { timec, client_id, code_id, status, budget, locationrealty, typerealty } = req.body;

  const contractRepository = getRepository(Contract);
  const clientRepository = getRepository(Client);

  try {
    const contract = await contractRepository.findOne({ where: { id } });

    if (!contract) {
      const customError = new CustomError(404, 'General', `Contract with id:${id} not found.`, ['Contract not found.']);
      return next(customError);
    }

    const client = await clientRepository.findOne(client_id);

    if (!client) {
      const customError = new CustomError(404, 'General', `Client with id:${client_id} not found.`, ['Client not found.']);
      return next(customError);
    }

    contract.timec = new Date(timec);
    contract.client = client;
    contract.code_id = code_id;
    contract.status = status;
    contract.budget = budget;
    contract.locationrealty = locationrealty;
    contract.typerealty = typerealty;

    try {
      await contractRepository.save(contract);
      res.customSuccess(200, 'Contract successfully saved.');
    } catch (err) {
      const customError = new CustomError(409, 'Raw', `Contract with id:${id} can't be saved.`, null, err);
      return next(customError);
    }
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
