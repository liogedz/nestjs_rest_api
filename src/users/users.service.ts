import { Injectable, NotFoundException } from '@nestjs/common';
import { Role } from 'src/common/role';
import { User } from 'src/common/user';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: Role.ADMIN },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: Role.ENGINEER,
    },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: Role.INTERN },
  ];

  findAll(role?: Role) {
    if (role) {
      const rolesArray = this.users.filter((user) => user.role === role);
      if (rolesArray.length === 0) {
        throw new NotFoundException(`No users found with role ${role}`);
      } else {
        return rolesArray;
      }
    }
    return this.users;
  }

  findOne(id: number) {
    const found = this.users.find((user) => user.id === id);
    if (!found) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return found;
  }

  create(createUserDto: CreateUserDto) {
    const maxId = this.users.reduce(
      (max, user) => (user.id && user.id > max ? user.id : max),
      0,
    );
    const newUser: User = {
      id: maxId + 1,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, UpdateUserDto: UpdateUserDto) {
    const user = this.findOne(id);
    if (user) {
      Object.assign(user, UpdateUserDto);
      return user;
    }
    return null;
  }

  delete(id: number) {
    const index = this.users.findIndex((user) => user.id === id);
    if (index !== -1) {
      const deletedUser = this.users.splice(index, 1)[0];
      return deletedUser;
    }
    return null;
  }
}
