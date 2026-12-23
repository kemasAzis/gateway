// import { Controller } from '@nestjs/common';

// @Controller('reservasi')
// export class ReservasiController {}


import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  Inject,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Reservasi')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'reservasi', version: '1' })
export class ReservasiController {
  constructor(
    @Inject('RESERVASI_SERVICE') private reservasiClient: ClientProxy,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Membuat reservasi tiket kunjungan (wajib login)' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        destinasiId: { type: 'number', example: 1 },
        tanggalKunjungan: { type: 'string', example: '2026-12-30' },
        jumlahTiket: { type: 'number', example: 2 },
      },
    },
  })
  async create(
    @Req() req: any,
    @Body()
    body: {
      destinasiId: number;
      tanggalKunjungan: string;
      jumlahTiket: number;
    },
  ) {
    const result = await firstValueFrom(
      this.reservasiClient.send('reservasi.create', {
        ...body,
        userId: req.user.userId,
      }),
    );
    if (result?.error) {
      throw new NotFoundException(result.error);
    }
    return result;
  }

  @Get('saya')
  @ApiOperation({ summary: 'Melihat daftar reservasi milik user yang sedang login' })
  async findMyReservasi(@Req() req: any) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.findByUser', req.user.userId),
    );
  }
}