import { getRepository } from 'typeorm';

import { User } from 'orm/entities/users/User';
import { CustomError } from 'utils/response/custom-error/CustomError';

export class UserService {
  private userRepository = getRepository(User);

  async findAll(): Promise<User[]> {
    return this.userRepository.find({
      select: ['id', 'username', 'name', 'email', 'role', 'language', 'created_at', 'updated_at'],
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne(id, {
      select: ['id', 'username', 'name', 'email', 'role', 'language', 'created_at', 'updated_at'],
    });

    if (!user) {
      throw new CustomError(404, 'General', `User with id:${id} not found.`, ['User not found.']);
    }

    return user;
  }

  async update(id: string, data: Partial<User>): Promise<void> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new CustomError(404, 'General', `User with id:${id} not found.`, ['User not found.']);
    }

    user.username = data.username;
    user.name = data.name;

    try {
      await this.userRepository.save(user);
    } catch (err) {
      throw new CustomError(409, 'Raw', `User '${user.email}' can't be saved.`, null, err);
    }
  }

  async delete(id: string): Promise<{ id: number; name: string; email: string }> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new CustomError(404, 'General', 'Not Found', [`User with id:${id} doesn't exists.`]);
    }

    try {
      await this.userRepository.delete(id);
      return { id: user.id, name: user.name, email: user.email };
    } catch (err) {
      throw new CustomError(409, 'Raw', `User with id:${id} can't be deleted.`, null, err);
    }
  }

  async register(email: string, password: string): Promise<void> {
    const existingUser = await this.userRepository.findOne({ where: { email } });

    if (existingUser) {
      throw new CustomError(400, 'General', 'User already exists', [
        `Email '${existingUser.email}' already exists`,
      ]);
    }

    try {
      const newUser = new User();
      newUser.email = email;
      newUser.password = password;
      newUser.hashPassword();
      await this.userRepository.save(newUser);
    } catch (err) {
      throw new CustomError(400, 'Raw', `User '${email}' can't be created`, null, err);
    }
  }

  async login(email: string, password: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { email } });

    if (!user || !user.checkIfPasswordMatch(password)) {
      throw new CustomError(404, 'General', 'Not Found', ['Incorrect email or password']);
    }

    return user;
  }

  async changePassword(id: number, name: string, password: string, passwordNew: string): Promise<void> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new CustomError(404, 'General', 'Not Found', [`User ${name} not found.`]);
    }

    if (!user.checkIfPasswordMatch(password)) {
      throw new CustomError(400, 'General', 'Not Found', ['Incorrect password']);
    }

    user.password = passwordNew;
    user.hashPassword();

    await this.userRepository.save(user);
  }
}

