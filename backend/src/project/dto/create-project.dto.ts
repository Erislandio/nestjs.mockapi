import { IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ example: 'My Awesome Project' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'A brief description of the project' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'my-proj' })
  @IsString()
  @IsNotEmpty()
  prefix: string;
}
