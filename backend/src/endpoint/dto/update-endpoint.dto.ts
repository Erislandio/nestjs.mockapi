import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateEndpointDto } from './create-endpoint.dto';

export class UpdateEndpointDto extends PartialType(OmitType(CreateEndpointDto, ['projectId'] as const)) {}
