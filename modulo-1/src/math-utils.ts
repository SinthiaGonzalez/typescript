export function calcularMedia(datos: number[]): number | null {
    if (datos.length === 0) {
        return null;
    }
    let suma = 0;
    for (const dato of datos) {
        suma += dato;
    }
    return suma / datos.length;
}