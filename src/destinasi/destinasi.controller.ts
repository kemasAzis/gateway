import { Controller, Get, Param, Query, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';

@ApiTags('Destinasi v1')
@Controller({ path: 'destinasi', version: '1' })
export class DestinasiController {
  constructor(
    @Inject('DESTINASI_SERVICE') private destinasiClient: ClientProxy,
    @Inject('RESERVASI_SERVICE') private reservasiClient: ClientProxy,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Menampilkan daftar destinasi (v1)' })
  @ApiQuery({ name: 'kategori', required: false })
  async findAll(@Query('kategori') kategori?: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findAll', { kategori }),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Menampilkan detail satu destinasi (v1)' })
  async findOne(@Param('id') id: number) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findOne', Number(id)),
    );
  }

  @Get(':id/lengkap')
  @ApiOperation({ summary: 'Menampilkan destinasi beserta ulasan terbaru (Agregasi)' })
  async getDestinasiLengkap(@Param('id') id: number) {
    const [destinasi, ulasan] = await Promise.all([
      firstValueFrom(this.destinasiClient.send('destinasi.findOne', Number(id))),
      firstValueFrom(this.reservasiClient.send('ulasan.findByDestinasi', Number(id))),
    ]);
    return { ...destinasi, ulasanTerbaru: ulasan };
  }
}

@ApiTags('Destinasi v2')
@Controller({ path: 'destinasi', version: '2' })
export class DestinasiControllerV2 {
  constructor(
    @Inject('DESTINASI_SERVICE') private destinasiClient: ClientProxy,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Menampilkan daftar destinasi dengan hargaDewasa & hargaAnak (v2)' })
  @ApiQuery({ name: 'kategori', required: false })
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