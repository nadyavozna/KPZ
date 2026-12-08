import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Client } from 'orm/entities/clients/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const { fullname, passportnum, address, email, phone } = req.body;

  const clientRepository = getRepository(Client);

  try {
    const client = await clientRepository.findOne({ where: { id } });

    if (!client) {
      const customError = new CustomError(404, 'General', `Client with id:${id} not found.`, ['Client not found.']);
      return next(customError);
    }

    client.fullname = fullname;
    client.passportnum = passportnum;
    client.address = address;
    client.email = email;
    client.phone = phone;

    try {
      await clientRepository.save(client);
      res.customSuccess(200, 'Client successfully saved.');
    } catch (err) {
      const customError = new CustomError(409, 'Raw', `Client '${client.fullname}' can't be saved.`, null, err);
      return next(customError);
    }
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
