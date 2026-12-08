import { Request, Response, NextFunction } from 'express';

import { ContractService } from 'services/ContractService';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const contractService = new ContractService();

  try {
    await contractService.delete(id);
    res.customSuccess(200, 'Contract successfully deleted.');
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
