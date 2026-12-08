import { Request, Response, NextFunction } from 'express';

import { ContractService } from 'services/ContractService';
import { ContractResponseDTO } from 'dto/ContractResponseDTO';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const contractService = new ContractService();

  try {
    const contract = await contractService.findOne(id);
    res.customSuccess(200, 'Contract found.', new ContractResponseDTO(contract));
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
