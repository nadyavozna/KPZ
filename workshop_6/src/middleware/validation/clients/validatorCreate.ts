import { Request, Response, NextFunction } from 'express';
import validator from 'validator';

import { CustomError } from 'utils/response/custom-error/CustomError';
import { ErrorValidation } from 'utils/response/custom-error/types';

export const validatorCreate = (req: Request, res: Response, next: NextFunction) => {
  const errorsValidation: ErrorValidation[] = [];

  const fullname = typeof req.body.fullname === 'string' ? req.body.fullname.trim() : '';
  const passportnum = typeof req.body.passportnum === 'string' ? req.body.passportnum.trim() : '';
  const address = typeof req.body.address === 'string' ? req.body.address.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  const phone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';

  if (validator.isEmpty(fullname)) {
    errorsValidation.push({ fullname: 'Fullname is required' });
  } else if (!validator.isLength(fullname, { max: 70 })) {
    errorsValidation.push({ fullname: 'Fullname must not exceed 70 characters' });
  }

  if (validator.isEmpty(passportnum)) {
    errorsValidation.push({ passportnum: 'Passport number is required' });
  } else if (!validator.isLength(passportnum, { max: 13 })) {
    errorsValidation.push({ passportnum: 'Passport number must not exceed 13 characters' });
  }

  if (validator.isEmpty(address)) {
    errorsValidation.push({ address: 'Address is required' });
  } else if (!validator.isLength(address, { max: 100 })) {
    errorsValidation.push({ address: 'Address must not exceed 100 characters' });
  }

  if (validator.isEmpty(email)) {
    errorsValidation.push({ email: 'Email is required' });
  } else {
    if (!validator.isEmail(email)) {
      errorsValidation.push({ email: 'Email is invalid' });
    }

    if (!validator.isLength(email, { max: 60 })) {
      errorsValidation.push({ email: 'Email must not exceed 60 characters' });
    }
  }

  if (validator.isEmpty(phone)) {
    errorsValidation.push({ phone: 'Phone is required' });
  } else if (!validator.isLength(phone, { max: 13 })) {
    errorsValidation.push({ phone: 'Phone must not exceed 13 characters' });
  }

  if (errorsValidation.length !== 0) {
    const customError = new CustomError(
      400,
      'Validation',
      'Create client validation error',
      null,
      null,
      errorsValidation,
    );
    return next(customError);
  }

  return next();
};
