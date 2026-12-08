import { Request, Response, NextFunction } from 'express';

import { UserService } from 'services/UserService';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const userService = new UserService();

  try {
    await userService.update(req.params.id, {
      username: req.body.username,
      name: req.body.name,
    });

    res.customSuccess(200, 'User successfully saved.');
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
