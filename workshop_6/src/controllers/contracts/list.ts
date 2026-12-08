import { Request, Response, NextFunction } from 'express';

import { ContractService } from 'services/ContractService';
import { ContractResponseDTO } from 'dto/ContractResponseDTO';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  const contractService = new ContractService();

  try {
    const contracts = await contractService.findAll();
    const contractsDTO = contracts.map((contract) => new ContractResponseDTO(contract));

    res.customSuccess(200, 'List of contracts.', contractsDTO);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Can't retrieve list of contracts.`, null, err));
  }
};
