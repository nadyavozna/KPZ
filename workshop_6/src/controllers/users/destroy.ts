import { Request, Response, NextFunction } from 'express';

import { UserService } from 'services/UserService';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const userService = new UserService();

  try {
    const user = await userService.delete(req.params.id);
    res.customSuccess(200, 'User successfully deleted.', user);
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
