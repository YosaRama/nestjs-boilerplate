import { AppException } from '@/common/errors/app.exception';

export class UserNotFoundException extends AppException {
  constructor(userId: string) {
    super({
      message: `User with id ${userId} not found`,
      statusCode: 404,
      errorCode: 'USER_NOT_FOUND',
    });
  }
}
