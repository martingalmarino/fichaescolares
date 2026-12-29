import {expect,it} from 'vitest';
import {aula,encuentros,organizacion,docentes} from '../data/aula2027';

it('mantiene rutas únicas en la colección y textos imprimibles sin editar',()=>{
 const fichas=[...aula,...encuentros,...organizacion,...docentes];
 expect(new Set(fichas.map(r=>r.slug)).size).toBe(fichas.length);
 for(const ficha of docentes){
  const textos=ficha.valor.split('\n');
  expect(textos.length).toBeGreaterThan(1);
  for(const linea of textos){
   expect(linea.trim()).not.toBe('');
   expect(Array.from(linea).length).toBeLessThanOrEqual(ficha.id==='entrega-materiales'?10:44);
  }
 }
});
