import { Request, Response, NextFunction } from 'express';

import { ClientService } from 'services/ClientService';
import { ClientResponseDTO } from 'dto/ClientResponseDTO';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const clientService = new ClientService();

  try {
    const client = await clientService.findOne(id);
    res.customSuccess(200, 'Client found.', new ClientResponseDTO(client));
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
