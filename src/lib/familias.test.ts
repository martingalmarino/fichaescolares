import {expect,it} from 'vitest';
import {fila,subtotal,precioValido,sugerencias} from './familias';
it('calcula en centavos por unidad y evita interpretar miles como decimales',()=>{
 expect(subtotal({...fila(),cantidad:3,precio:'0,10'})).toBe(30);
 expect(subtotal({...fila(),cantidad:2,precio:'1234,56'})).toBe(246912);
 for(const valor of ['-20','2.500','1.000,25','NaN','1e9'])expect(precioValido(valor)).toBe(false);
});
it('ajusta la lista al grado y respeta el espacio de una hoja',()=>{
 for(let i=0;i<8;i++)expect(sugerencias('lista',i).length).toBeLessThanOrEqual(19);
 expect(sugerencias('lista',0)).toContain('Crayones');
 expect(sugerencias('lista',6)).toContain('Transportador');
 expect(sugerencias('rutina',1)).toHaveLength(12);
});
