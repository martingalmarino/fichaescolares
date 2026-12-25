import calendario from '../data/calendario-escolar/2027.json';
import { provincias } from '../data/provincias';

export function GET() {
 const fechas = Object.entries(calendario.jurisdicciones).map(([slug, j]) => ({
  nombre: slug === 'caba' ? 'CABA' : provincias.find(p => p.slug === slug)?.nombre ?? slug,
  inicio: j.inicio, fin: j.fin, invierno: j.invierno, estado: j.estado,
  regreso: 'vueltaDocentes' in j ? j.vueltaDocentes : null
 }));
 return Response.json(fechas);
}
