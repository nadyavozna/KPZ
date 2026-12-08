import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Contract } from 'orm/entities/contracts/Contract';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  const contractRepository = getRepository(Contract);

  try {
    const contracts = await contractRepository.find({
      relations: ['client'],
    });

    res.customSuccess(200, 'List of contracts.', contracts);
  } catch (err) {
    const customError = new CustomError(400, 'Raw', `Can't retrieve list of contracts.`, null, err);
    return next(customError);
  }
};
