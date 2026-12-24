import { useRef, useState } from 'preact/hooks';
import { paginaPDF } from '../lib/paginaPDF';

export default function NombresKit({tipo}:{tipo:string}) {
 const cartel = tipo === 'carteles';
 const [nombres, cambiar] = useState<string[]>(Array(cartel ? 3 : 4).fill(''));
 const [estado, avisar] = useState('');
 const fondo = useRef<HTMLImageElement>(null);
 const hayNombres = nombres.some(n=>n.trim());
 async function descargar() {
  try {
   avisar('Preparando la hoja…');
   const imagen = fondo.current!;
   await imagen.decode();
   const canvas = document.createElement('canvas');
   canvas.width=1785; canvas.height=2526;
   const ctx=canvas.getContext('2d')!;
   ctx.drawImage(imagen,0,0,canvas.width,canvas.height);
   ctx.scale(3,3);ctx.fillStyle='#172e40';ctx.textAlign='center';
   nombres.forEach((valor,i)=>{
    const nombre=valor.trim();
    if(!nombre) return;
    if(cartel){
     ctx.font='bold 32px Arial';
     ctx.fillText(nombre,330,215+i*250,352);
     ctx.save();ctx.translate(265,83+i*250);ctx.rotate(Math.PI);
     ctx.fillText(nombre,0,0,352);ctx.restore();
    }else{
     ctx.font='bold 12px Arial';
     ctx.fillText(nombre,100+i*131,373,96);
    }
   });
   const jpg=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(),'image/jpeg',.96));
   const enlace=document.createElement('a');
   enlace.href=URL.createObjectURL(paginaPDF(new Uint8Array(await jpg.arrayBuffer()),canvas.width,canvas.height));
   enlace.download=tipo+'-aulita.pdf';
   document.body.append(enlace);enlace.click();enlace.remove();
   setTimeout(()=>URL.revokeObjectURL(enlace.href),60000);
   avisar('PDF preparado. Imprimí en A4 al 100 %.');
  }catch{avisar('No se pudo preparar la hoja. Volvé a intentar la descarga.')}
 }
 return <details class="my-4 rounded-xl border border-borde bg-white p-4">
  <summary class="cursor-pointer font-semibold text-azul">Personalizar con nombres</summary>
  <p class="my-3 text-sm">Los nombres se usan en este dispositivo y no se guardan. {cartel?'Cada nombre se imprime en ambas caras.':'Completá de izquierda a derecha.'} Podés dejar espacios en blanco.</p>
  <img hidden ref={fondo} alt="" src={'/imprimibles/2027/'+tipo+'-base.png'}/>
  {nombres.map((n,i)=><label key={i} class="mb-2 block text-sm">Nombre {i+1}
   <input class="mt-1 block w-full rounded-lg border border-borde p-3 text-base" value={n} maxLength={cartel?32:18} autoComplete="off" onInput={e=>{
    const nuevo=[...nombres];nuevo[i]=e.currentTarget.value;cambiar(nuevo);avisar('');
   }}/></label>)}
  <button type="button" disabled={!hayNombres} onClick={descargar} class="rounded-lg bg-azul p-3 font-semibold text-white disabled:opacity-60">Descargar PDF con nombres</button>
  <button type="button" class="p-3 underline" onClick={()=>{cambiar(nombres.map(()=>''));avisar('')}}>Borrar nombres</button>
  <p role="status">{estado}</p>
 </details>
}
