import { Controller, Get, Param, Query, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('destinasi')
export class DestinasiController {
  constructor(
    @Inject('DESTINASI_SERVICE') private destinasiClient: ClientProxy,
    @Inject('RESERVASI_SERVICE') private reservasiClient: ClientProxy,
  ) {}

  @Get()
  async findAll(@Query('kategori') kategori?: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findAll', { kategori }),
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findOne', Number(id)),
    );
  }

  @Get(':id/lengkap')
  async getDestinasiLengkap(@Param('id') id: number) {
    const [destinasi, ulasan] = await Promise.all([
      firstValueFrom(this.destinasiClient.send('destinasi.findOne', Number(id))),
      firstValueFrom(this.reservasiClient.send('ulasan.findByDestinasi', Number(id))),
    ]);
    return { ...destinasi, ulasanTerbaru: ulasan };
  }
}