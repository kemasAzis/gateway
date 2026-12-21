import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DestinasiController } from './destinasi.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'DESTINASI_SERVICE',
        transport: Transport.TCP,
        options: { 
          // host: '127.0.0.1',
          host: process.env.DESTINASI_HOST || 'service-destinasi',
          port: 5001 },
      },
      {
        name: 'RESERVASI_SERVICE',
        transport: Transport.TCP,
        options: { 
          // host: '127.0.0.1',
          host: process.env.RESERVASI_HOST || 'service-reservasi',
          port: 5002 },
      },
    ]),
  ],
  controllers: [DestinasiController],
})
export class DestinasiModule {}