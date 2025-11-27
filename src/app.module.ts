import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ContactoModule } from './contacto/contacto.module';

@Module({
  imports: [ContactoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
