import { Request, Response, NextFunction } from 'express';

import { UserService } from 'services/UserService';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const changePassword = async (req: Request, res: Response, next: NextFunction) => {
  const { password, passwordNew } = req.body;
  const { id, name } = req.jwtPayload;
  const userService = new UserService();

  try {
    await userService.changePassword(id, name, password, passwordNew);
    res.customSuccess(200, 'Password successfully changed.');
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
