import { Request, Response, NextFunction } from 'express';

import { ClientService } from 'services/ClientService';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const { fullname, passportnum, address, email, phone } = req.body;
  const id = req.params.id;
  const clientService = new ClientService();

  try {
    await clientService.update(id, {
      fullname,
      passportnum,
      address,
      email,
      phone,
    });

    res.customSuccess(200, 'Client successfully saved.');
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
