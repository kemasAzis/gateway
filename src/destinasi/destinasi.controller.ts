import { Controller, Get, Param, Query, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller({ path: 'destinasi', version: '1' })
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

// Controller for version 2 of destinasi endpoints
@Controller({ path: 'destinasi', version: '2' })
export class DestinasiControllerV2 {
  constructor(
    @Inject('DESTINASI_SERVICE') private destinasiClient: ClientProxy,
  ) {}

  @Get()
  async findAll(@Query('kategori') kategori?: string) {
    const data = await firstValueFrom(
      this.destinasiClient.send('destinasi.findAll', { kategori }),
    );
    return data.map((item: any) => ({
      id: item.id,
      nama: item.nama,
      kategori: item.kategori,
      hargaDewasa: item.hargaTiket,
      hargaAnak: Math.round(item.hargaTiket * 0.5),
    }));
  }
}