import { Type } from "class-transformer";
import { IsNumber, Min, Max, IsString, IsNotEmpty, IsOptional, IsUrl, MaxLength } from "class-validator";

// Define y valida los campos aceptados al crear un producto.
export class CreateProductDto {
    // El nombre debe ser texto.
    @IsString()
    @IsNotEmpty()
    public name!: string;
    // El precio debe ser numerico, no negativo y tener como maximo tres decimales.
    // Type convierte el valor de texto habitual en JSON/query a numero antes de validarlo.
    @IsNumber({maxDecimalPlaces: 2})
    @Min(0.01)
    @Type(()=> Number)
    public price!: number;

    @IsString()
    @IsNotEmpty()
    @MaxLength(64)
    sku!: string;

    @IsString()
    @IsNotEmpty()
    brand!: string;

    @IsString()
    @IsNotEmpty()
    color!: string;

    @IsNumber({ maxDecimalPlaces: 1 })
    @Min(8)
    @Max(40)
    sizeMx!: number;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
    imageUrl?: string;
}
