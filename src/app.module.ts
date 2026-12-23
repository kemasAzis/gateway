import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DestinasiModule } from './destinasi/destinasi.module';
import { AuthModule } from './auth/auth.module';
import { ReservasiModule } from './reservasi/reservasi.module';

@Module({
  imports: [DestinasiModule, AuthModule, ReservasiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
