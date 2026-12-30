import {expect,it} from 'vitest';
import {dias,faltan,importes} from './complementos.mjs';
import {aula,docentes,encuentros,extras,kits,organizacion} from '../data/aula2027';

it('ubica los 365 días desde el lunes y termina febrero el domingo 28',()=>{
 expect(dias(1)[0]).toEqual([1,4,0]);
 expect(dias(2).at(-1)).toEqual([28,6,3]);
 expect(Array.from({length:12},(_,i)=>dias(i+1)).flat()).toHaveLength(365);
});
it('cuenta días por la fecha local de Córdoba',()=>{
 expect(faltan('2027-03-01',new Date('2027-03-01T02:59:00Z'))).toBe(1);
 expect(faltan('2027-03-01',new Date('2027-03-01T03:00:00Z'))).toBe(0);
});
it('convierte pesos en centavos sin aceptar negativos ni filas incompletas',()=>{
 expect(importes('Libro;12,30;0.10')).toEqual([['Libro',1230,10]]);
 expect(importes('Libro;-1;100')).toBeNull();
 expect(importes('A;10')).toBeNull();
 expect(importes('')).toEqual([]);
});
it('arma cinco kits con referencias válidas y rutas únicas',()=>{
 const todas=[...aula,...encuentros,...docentes,...organizacion,...extras,...kits];
 expect(new Set(todas.map(r=>r.slug)).size).toBe(todas.length);
 expect(kits).toHaveLength(5);
 for(const k of kits)for(const id of k.valor.split(' ')){
  expect([...aula,...encuentros,...docentes,...extras].filter(r=>r.id===id)).toHaveLength(1);
 }
});
