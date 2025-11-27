import { Injectable } from '@nestjs/common';
import { CreateContactoDto } from './dto/create-contacto.dto';


@Injectable()
export class ContactoService {
  create(createContactoDto: CreateContactoDto) {
    return 'This action adds a new contacto';
  }

  findAll() {
    return `This action returns all contacto`;
  }

  findOne(id: number) {
    return `This action returns a #${id} contacto`;
  }

}
