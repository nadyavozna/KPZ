import { Request, Response, NextFunction } from 'express';

import { ClientService } from 'services/ClientService';
import { ClientResponseDTO } from 'dto/ClientResponseDTO';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  const clientService = new ClientService();

  try {
    const clients = await clientService.findAll();
    const clientsDTO = clients.map((client) => new ClientResponseDTO(client));

    res.customSuccess(200, 'List of clients.', clientsDTO);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Can't retrieve list of clients.`, null, err));
  }
};
