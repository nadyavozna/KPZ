import { Request, Response, NextFunction } from 'express';

import { ClientService } from 'services/ClientService';
import { ClientResponseDTO } from 'dto/ClientResponseDTO';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { fullname, passportnum, address, email, phone } = req.body;
  const clientService = new ClientService();

  try {
    const client = await clientService.create({
      fullname,
      passportnum,
      address,
      email,
      phone,
    });

    res.customSuccess(201, 'Client successfully created.', new ClientResponseDTO(client));
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    return next(new CustomError(400, 'Raw', `Client can't be created.`, null, err));
  }
};
