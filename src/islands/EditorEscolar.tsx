import {useEffect,useRef,useState} from 'preact/hooks';
import {dias,tonos,materias,dibujar} from '../lib/hojaEscolar';
import {paginaPDF} from '../lib/paginaPDF';

export default function EditorEscolar({horario}:{horario:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const [datos,setDatos]=useState<Record<string,string>>({});
 const [cantidad,diasSemana]=useState(5);
 const [bloques,modulos]=useState(7);
 const [dia,elegirDia]=useState(0);
 const [color,elegirColor]=useState(0);
 const [error,setError]=useState(false);
 const pintar=()=>dibujar(canvas.current!,horario,datos,cantidad,bloques,color);
 useEffect(()=>{pintar()},[datos,cantidad,bloques,color]);
 function campo(id:string,titulo:string,max:number,ejemplo='',lista=false){
  return <label>{titulo}<input autoComplete="off" maxLength={max} list={lista?'materias':undefined} value={datos[id]||''} placeholder={ejemplo} onInput={e=>{const value=e.currentTarget.value;setDatos(prev=>({...prev,[id]:value}))}}/></label>
 }
 async function descargar(){
  setError(false);
  try{
   pintar();
   const hoja=canvas.current!;
   const foto=await new Promise<Blob>((ok,fallo)=>hoja.toBlob(b=>b?ok(b):fallo(),'image/jpeg',.96));
   const url=URL.createObjectURL(paginaPDF(new Uint8Array(await foto.arrayBuffer()),hoja.width,hoja.height));
   const a=document.createElement('a');a.href=url;a.download=(horario?'horario':'caratula')+'-aulita.pdf';
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch{setError(true)}
 }
 return <div class={'escolar '+(horario?'horizontal':'vertical')}>
  <div class="config no-print">
   <h2>{horario?'Tu semana':'Tu carátula'}</h2>
   <datalist id="materias">{materias.map(v=><option key={v} value={v}/>)}</datalist>
   {!horario && campo('materia','Materia o título',36,'Mi carpeta',true)}
   {campo('d0','Nombre y apellido',42)}
   {!horario && campo('d1','Escuela',52)}
   {campo('d2','Grado o sala',20)}
   {!horario && campo('d3','Docente',42)}
   {horario?<>
    <div class="doble">
     <label>Semana<select value={cantidad} onChange={e=>{const n=Number(e.currentTarget.value);diasSemana(n);elegirDia(Math.min(dia,n-1))}}><option value="5">Lun. a vie.</option><option value="6">Lun. a sáb.</option></select></label>
     <label>Módulos<select value={bloques} onChange={e=>modulos(Number(e.currentTarget.value))}>{[4,5,6,7,8,9,10].map(n=><option value={n}>{n}</option>)}</select></label>
    </div>
    <label>Día para editar<select value={dia} onChange={e=>elegirDia(Number(e.currentTarget.value))}>{dias.slice(0,cantidad).map((d,i)=><option value={i}>{d}</option>)}</select></label>
    <p>Las horas se repiten toda la semana. Cambiá el día para completar cada columna.</p>
    {Array.from({length:bloques},(_,i)=><div class="doble" key={i}>
     {campo('h'+i,'Hora '+(i+1),13,'08:00')}
     {campo(i+'-'+dia,'Materia '+(i+1),28,'Ej. Lengua',true)}
    </div>)}
    {campo('nota','Recordatorios',90)}
   </>:<fieldset><legend>Color del cuaderno</legend><div class="tonos">{tonos.map((t,i)=><button type="button" style={{backgroundColor:t}} aria-label={['Amarillo','Menta','Celeste','Durazno'][i]} aria-pressed={i===color} onClick={()=>elegirColor(i)}>{i===color?'✓':''}</button>)}</div></fieldset>}
   <button type="button" class="borrar" onClick={()=>{if(!Object.values(datos).some(Boolean)||confirm('¿Borrar todos los datos que completaste?')){setDatos({});elegirDia(0)}}}>Borrar datos</button>
  </div>
  <div class="resultado">
   <div class="acciones-hoja no-print">
    <button type="button" onClick={()=>{pintar();window.print()}}>Imprimir</button>
    <button type="button" onClick={descargar}>Descargar PDF</button>
   </div>
   {error&&<p class="no-print" role="alert">No se pudo crear el PDF. Usá Imprimir y elegí Guardar como PDF.</p>}
   <div class="fondo-hoja"><canvas ref={canvas} role="img" aria-label={horario?'Vista del horario semanal':'Vista de la carátula'} width={horario?2526:1785} height={horario?1785:2526}/></div>
  </div>
 </div>
}
