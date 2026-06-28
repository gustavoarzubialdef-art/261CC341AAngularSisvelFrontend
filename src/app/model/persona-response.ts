import { Sexo } from "./sexo";
import { TipoDocumento } from "./tipo-documento";
import { Ubigeo } from "./ubigeo";

export interface PersonaResponse {
    idPersona: number;
    apellidoPaterno: string;
    apellidoMaterno: string;
    nombres: string;
    sexo: Sexo;
    tipoDocumento: TipoDocumento;
    numDocumento: string;
    fechaNacimiento: Date;
    ubigeo: Ubigeo;
    direccion: string;
    telefono: string;
}
