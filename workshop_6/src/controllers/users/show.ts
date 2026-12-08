import { Request, Response, NextFunction } from 'express';

import { UserService } from 'services/UserService';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const userService = new UserService();

  try {
    const user = await userService.findOne(req.params.id);
    res.customSuccess(200, 'User found', user);
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
