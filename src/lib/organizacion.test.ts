import {expect,it} from 'vitest';
import {repartir} from './organizacion.mjs';

it('reparte sin perder homónimos ni dejar grupos vacíos',()=>{
 for(let n=2;n<=40;n++){
  const nombres=Array.from({length:n},(_,i)=>String(i%9));
  for(let k=2;k<=Math.min(n,8);k++){
   const equipos=repartir(nombres,k);
   const size=equipos.map((g:string[])=>g.length);
   expect(Math.min(...size)).toBeGreaterThan(0);
   expect(Math.max(...size)-Math.min(...size)).toBeLessThanOrEqual(1);
   expect(equipos.flat().sort()).toEqual([...nombres].sort());
  }
 }
});
