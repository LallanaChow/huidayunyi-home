import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'hdyysky-secret-key-2024';

@Controller('api/admin')
export class AuthController {
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() body: { username: string; password: string }) {
    const { username, password } = body;
    if (username === 'admin' && password === 'admin123') {
      const token = jwt.sign({ id: 1, username: 'admin' }, JWT_SECRET, { expiresIn: '7d' });
      return { token, user: { id: 1, username: 'admin', role: 'admin' } };
    }
    return { statusCode: 401, error: '用户名或密码错误' };
  }
}
