import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Client } from 'orm/entities/clients/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { fullname, passportnum, address, email, phone } = req.body;

  const clientRepository = getRepository(Client);

  try {
    const client = clientRepository.create({
      fullname,
      passportnum,
      address,
      email,
      phone,
    });

    await clientRepository.save(client);

    res.customSuccess(201, 'Client successfully created.', client);
  } catch (err) {
    const customError = new CustomError(400, 'Raw', `Client can't be created.`, null, err);
    return next(customError);
  }
};
