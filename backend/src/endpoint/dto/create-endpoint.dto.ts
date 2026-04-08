import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsString, IsUUID } from 'class-validator';

export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
}

export class CreateSchemaDto {
  @ApiProperty({ example: 'name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'type' })
  @IsString()
  @IsNotEmpty()
  type: string;

  @ApiProperty({ example: 'fakerMethod' })
  @IsString()
  @IsNotEmpty()
  fakerMethod: string;

}

export class CreateEndpointDto {
  @ApiProperty({ example: '/users' })
  @IsString()
  @IsNotEmpty()
  path: string;

  @ApiProperty({ enum: HttpMethod, example: HttpMethod.GET })
  @IsEnum(HttpMethod)
  @IsNotEmpty()
  method: string;

  @ApiProperty({ type: [CreateSchemaDto] })
  @IsArray()
  @IsNotEmpty()
  schema: CreateSchemaDto[];

  @ApiProperty({ example: true })
  @IsBoolean()
  @IsNotEmpty()
  isArray: boolean;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @IsNotEmpty()
  quantity: number;

  @ApiProperty({ example: 'projectId-uuid' })
  @IsUUID()
  @IsNotEmpty()
  projectId: string;
}
