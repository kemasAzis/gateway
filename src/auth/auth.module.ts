import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'rahasia_wisataku',
      signOptions: { expiresIn: '1h' },
    }),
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
  controllers: [AuthController],
  providers: [JwtStrategy],
})
export class AuthModule {}