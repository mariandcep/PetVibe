export interface Doctor {
    iddoctor: number;
    nombre: string;
    especialidad: string;
}

export interface TurnoDisponible {
    idturno: number;
    iddoctor: number;
    hora: string;
    tipo_atencion: string; 
    imagen: string; 
    disponible: boolean;
}
