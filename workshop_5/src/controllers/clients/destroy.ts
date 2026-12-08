import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Client } from 'orm/entities/clients/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;

  const clientRepository = getRepository(Client);

  try {
    const client = await clientRepository.findOne({ where: { id } });

    if (!client) {
      const customError = new CustomError(404, 'General', `Client with id:${id} not found.`, ['Client not found.']);
      return next(customError);
    }

    try {
      await clientRepository.remove(client);
      res.customSuccess(200, 'Client successfully deleted.');
    } catch (err) {
      const customError = new CustomError(409, 'Raw', `Client with id:${id} can't be deleted.`, null, err);
      return next(customError);
    }
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
