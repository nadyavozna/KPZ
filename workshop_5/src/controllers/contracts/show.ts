import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Contract } from 'orm/entities/contracts/Contract';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;

  const contractRepository = getRepository(Contract);

  try {
    const contract = await contractRepository.findOne({
      where: { id },
      relations: ['client'],
    });

    if (!contract) {
      const customError = new CustomError(404, 'General', `Contract with id:${id} not found.`, ['Contract not found.']);
      return next(customError);
    }

    res.customSuccess(200, 'Contract found.', contract);
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
