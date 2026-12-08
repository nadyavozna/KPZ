import { Request, Response, NextFunction } from 'express';

import { ContractService } from 'services/ContractService';
import { ContractResponseDTO } from 'dto/ContractResponseDTO';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const contractService = new ContractService();

  try {
    const contract = await contractService.create(req.body);
    res.customSuccess(201, 'Contract successfully created.', new ContractResponseDTO(contract));
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    return next(new CustomError(400, 'Raw', `Contract can't be created.`, null, err));
  }
};
