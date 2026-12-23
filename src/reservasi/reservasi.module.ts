// import { Module } from '@nestjs/common';
// import { ReservasiController } from './reservasi.controller';

// @Module({
//   controllers: [ReservasiController]
// })
// export class ReservasiModule {}


import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ReservasiController } from './reservasi.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'RESERVASI_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.RESERVASI_HOST || 'service-reservasi',
          port: 5002,
        },
      },
    ]),
  ],
  controllers: [ReservasiController],
})
export class ReservasiModule {}