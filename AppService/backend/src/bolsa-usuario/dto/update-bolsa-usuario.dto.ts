import { PartialType } from '@nestjs/swagger';
import { CreateBolsaUsuarioDto } from './create-bolsa-usuario.dto';

export class UpdateBolsaUsuarioDto extends PartialType(CreateBolsaUsuarioDto) {}
