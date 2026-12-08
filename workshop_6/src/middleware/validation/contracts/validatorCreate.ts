import { Request, Response, NextFunction } from 'express';
import validator from 'validator';

import { CustomError } from 'utils/response/custom-error/CustomError';
import { ErrorValidation } from 'utils/response/custom-error/types';

export const validatorCreate = (req: Request, res: Response, next: NextFunction) => {
  const errorsValidation: ErrorValidation[] = [];

  const { timec, client_id, code_id, status, budget, locationrealty, typerealty } = req.body;

  const date = typeof timec === 'string' ? timec.trim() : '';
  const clientId = String(client_id || '');
  const codeId = String(code_id || '');
  const contractStatus = typeof status === 'string' ? status.trim() : '';
  const contractBudget = String(budget === undefined || budget === null ? '' : budget);
  const location = typeof locationrealty === 'string' ? locationrealty.trim() : '';
  const type = typeof typerealty === 'string' ? typerealty.trim() : '';

  if (validator.isEmpty(date) || !validator.isISO8601(date)) {
    errorsValidation.push({ timec: 'A valid date is required' });
  }

  if (!validator.isInt(clientId, { gt: 0 })) {
    errorsValidation.push({ client_id: 'Client ID must be a positive integer' });
  }

  if (!validator.isInt(codeId, { gt: 0 })) {
    errorsValidation.push({ code_id: 'Code ID must be a positive integer' });
  }

  if (validator.isEmpty(contractStatus)) {
    errorsValidation.push({ status: 'Status is required' });
  } else if (!validator.isLength(contractStatus, { max: 20 })) {
    errorsValidation.push({ status: 'Status must not exceed 20 characters' });
  }

  if (!validator.isFloat(contractBudget, { gt: 0 })) {
    errorsValidation.push({ budget: 'Budget must be a positive number' });
  }

  if (validator.isEmpty(location)) {
    errorsValidation.push({ locationrealty: 'Realty location is required' });
  } else if (!validator.isLength(location, { max: 100 })) {
    errorsValidation.push({ locationrealty: 'Realty location must not exceed 100 characters' });
  }

  if (validator.isEmpty(type)) {
    errorsValidation.push({ typerealty: 'Realty type is required' });
  } else if (!validator.isLength(type, { max: 35 })) {
    errorsValidation.push({ typerealty: 'Realty type must not exceed 35 characters' });
  }

  if (errorsValidation.length !== 0) {
    const customError = new CustomError(
      400,
      'Validation',
      'Create contract validation error',
      null,
      null,
      errorsValidation,
    );
    return next(customError);
  }

  return next();
};
