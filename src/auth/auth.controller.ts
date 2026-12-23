import { Controller, Post, Body, Inject, ConflictException, UnauthorizedException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';

@ApiTags('Auth')
@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(
    @Inject('RESERVASI_SERVICE') private reservasiClient: ClientProxy,
    private jwtService: JwtService,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Mendaftar sebagai wisatawan baru' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nama: { type: 'string', example: 'Budi Santoso' },
        email: { type: 'string', example: 'budi@wisataku.id' },
        password: { type: 'string', example: 'rahasia123' },
      },
    },
  })
  async register(@Body() body: { nama: string; email: string; password: string }) {
    const result = await firstValueFrom(
      this.reservasiClient.send('auth.register', body),
    );
    if (result?.error) {
      throw new ConflictException(result.error);
    }
    return result;
  }

  @Post('login')
  @ApiOperation({ summary: 'Login untuk mendapatkan token JWT' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'budi@wisataku.id' },
        password: { type: 'string', example: 'rahasia123' },
      },
    },
  })
  async login(@Body() body: { email: string; password: string }) {
    const user = await firstValueFrom(
      this.reservasiClient.send('auth.validateUser', body),
    );
    if (!user) {
      throw new UnauthorizedException('Email atau password salah');
    }
    const payload = { sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      token_type: 'Bearer',
      user,
    };
  }
}