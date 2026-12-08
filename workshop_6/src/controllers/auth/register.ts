import { Request, Response, NextFunction } from 'express';

import { UserService } from 'services/UserService';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  const userService = new UserService();

  try {
    await userService.register(req.body.email, req.body.password);
    res.customSuccess(200, 'User successfully created.');
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
