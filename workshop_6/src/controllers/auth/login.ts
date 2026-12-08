import { Request, Response, NextFunction } from 'express';

import { Role } from 'orm/entities/users/types';
import { JwtPayload } from 'types/JwtPayload';
import { UserService } from 'services/UserService';
import { createJwtToken } from 'utils/createJwtToken';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  const userService = new UserService();

  try {
    const user = await userService.login(email, password);

    const jwtPayload: JwtPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role as Role,
      created_at: user.created_at,
    };

    try {
      const token = createJwtToken(jwtPayload);
      res.customSuccess(200, 'Token successfully created.', `Bearer ${token}`);
    } catch (err) {
      const customError = new CustomError(400, 'Raw', "Token can't be created", null, err);
      return next(customError);
    }
  } catch (err) {
    if (err instanceof CustomError) {
      return next(err);
    }

    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
