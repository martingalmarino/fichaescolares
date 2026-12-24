import {useEffect,useRef,useState} from 'preact/hooks';
import type {Tipo} from '../data/familias';
import {precioValido,dibujarHoja,etapas,fila,niveles,pesos,subtotal,sugerencias,tonos,type Fila} from '../lib/familias';
import {paginaPDF} from '../lib/paginaPDF';
import '../styles/familias.css';

export default function EditorFamilia({tipo}:{tipo:Tipo}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const [nombre,setNombre]=useState(''),[grado,setGrado]=useState(''),[materia,setMateria]=useState('');
 const [nivel,setNivel]=useState(1),[color,setColor]=useState(0),[indice,setIndice]=useState(0);
 const [a5,setA5]=useState(false),[error,setError]=useState(false);
 const [filas,setFilas]=useState(()=>sugerencias(tipo,1).map(fila));
 const lista=tipo==='lista', gasto=tipo==='gastos', rutina=tipo==='rutina';
 const limite=gasto?14:19;
 const editar=(i:number,d:Partial<Fila>)=>setFilas(prev=>prev.map((f,j)=>i===j?{...f,...d}:f));
 const pintar=()=>dibujarHoja(canvas.current!,tipo,nombre,lista?niveles[nivel]:grado,materia,filas,color,indice,a5);
 useEffect(pintar,[nombre,nivel,grado,materia,filas,color,indice,a5]);
 const invalido=gasto&&filas.some(f=>!precioValido(f.precio));
 const total=filas.reduce((s,f)=>s+subtotal(f),0);
 const debe=filas.reduce((s,f)=>s+(f.listo?0:subtotal(f)),0);
 async function descargar(){
  try{
   setError(false);pintar();
   const c=canvas.current!;
   const jpg=await new Promise<Blob>((ok,fail)=>c.toBlob(b=>b?ok(b):fail(),'image/jpeg',.96));
   const a=document.createElement('a');
   a.href=URL.createObjectURL(paginaPDF(new Uint8Array(await jpg.arrayBuffer()),c.width,c.height));
   a.download='aulita-'+tipo+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  }catch{setError(true)}
 }
 return <div class="familia">
  <div class="ajustes no-print">
   <h2>{lista?'Prepará la lista':gasto?'Armá tu presupuesto':rutina?'Organizá el día':'Personalizá la hoja'}</h2>
   {(gasto||lista||rutina)&&<a href="#hoja-familiar">Ver hoja y descargar ↓</a>}
   <label>{gasto?'Referencia (opcional)':'Nombre (opcional)'}<input autoComplete="off" value={nombre} maxLength={42} onInput={e=>setNombre(e.currentTarget.value)}/></label>
   {lista?<label>Grado<select value={nivel} onChange={e=>{
    const n=Number(e.currentTarget.value);
    if(JSON.stringify(filas)!==JSON.stringify(sugerencias(tipo,nivel).map(fila))&&!confirm('¿Reemplazar tu lista por las sugerencias del nuevo grado?')){e.currentTarget.value=String(nivel);return}
    setNivel(n);setFilas(sugerencias(tipo,n).map(fila))
   }}>{niveles.map((v,i)=><option value={i}>{v}</option>)}</select></label>:
   !gasto&&!rutina&&<label>Grado y división<input maxLength={24} value={grado} onInput={e=>setGrado(e.currentTarget.value)}/></label>}
   {lista&&<p>Lista orientativa. Editá los materiales según lo que pida tu escuela.</p>}
   {gasto&&<p>Precios en pesos argentinos por unidad. Usá coma para los centavos y omití los puntos de miles. Marcá lo que ya pagaste.</p>}
   {(lista||gasto)&&<div class="resumen" role="status">{invalido?'Revisá los precios marcados antes de calcular.':gasto?<><b>Total {pesos(total)}</b><br/>Falta pagar {pesos(debe)}</>:<b>{filas.filter(f=>f.listo).length} de {filas.length} materiales listos</b>}</div>}
   {rutina&&<p>Modificá los pasos y agregá horarios si querés. Dejá una tarea vacía para completarla a mano.</p>}
   {(lista||gasto)&&<div aria-hidden="true" class="linea"><span>{gasto?'Pago':'Tengo'}</span><span>{gasto?'Concepto':'Material'}</span><span>Cant.</span></div>}
   {filas.map((f,i)=><div key={i}>
    {rutina&&i%4===0&&<h3>{etapas[i/4]}</h3>}
    <div class={rutina?'paso':'linea'}>
     {rutina?<input type="time" aria-label={'Hora '+(i+1)} value={f.hora} onInput={e=>editar(i,{hora:e.currentTarget.value})}/>:
     <label><input type="checkbox" aria-label={(gasto?'Pagado: ':'Tengo: ')+(f.nombre||i+1)} checked={f.listo} onChange={e=>editar(i,{listo:e.currentTarget.checked})}/></label>}
     <input autoComplete="off" aria-label={(gasto?'Concepto ':rutina?'Tarea ':'Material ')+(i+1)} value={f.nombre} maxLength={gasto?28:42} onInput={e=>editar(i,{nombre:e.currentTarget.value})}/>
     {!rutina&&<>
      <input type="number" min={1} max={999} aria-label={'Cantidad '+(i+1)} value={f.cantidad} onInput={e=>editar(i,{cantidad:Math.max(1,Math.min(999,Math.trunc(Number(e.currentTarget.value))))})}/>
      <button type="button" aria-label={'Quitar fila '+(i+1)} onClick={()=>setFilas(filas.filter((_,j)=>i!==j))}>×</button>
     </>}
    </div>
    {gasto&&<div class="precio"><label>Precio unitario<input inputMode="decimal" value={f.precio} placeholder="0,00" aria-invalid={!precioValido(f.precio)} onInput={e=>editar(i,{precio:e.currentTarget.value})}/></label><span>{precioValido(f.precio)?pesos(subtotal(f)):'Usá hasta 9 cifras y dos decimales. Ej. 1200,50.'}</span></div>}
   </div>)}
   {(lista||gasto)&&<button type="button" disabled={filas.length>=limite} onClick={()=>setFilas([...filas,fila()])}>{filas.length>=limite?'Hoja completa':gasto?'+ Agregar gasto':'+ Agregar material'}</button>}
   {!lista&&!gasto&&!rutina&&<>
    <label>Materia o título<input value={materia} placeholder="Matemática" maxLength={36} onInput={e=>setMateria(e.currentTarget.value)}/></label>
    {tipo==='tapas'?<label>Tamaño de la tapa<select onChange={e=>setA5(e.currentTarget.value==='A5')}><option>A4</option><option>A5</option></select></label>:
    <label>Posición de la pestaña<select onChange={e=>setIndice(Number(e.currentTarget.value))}>{[0,1,2,3,4,5].map(n=><option value={n}>{n+1}</option>)}</select></label>}
    <fieldset><legend>Color</legend>{tonos.map((t,i)=><button type="button" style={{background:t}} onClick={()=>setColor(i)} aria-pressed={color===i} aria-label={['Amarillo','Menta','Celeste','Durazno'][i]}>{color===i?'✓':''}</button>)}</fieldset>
   </>}
   <a href="#hoja-familiar">Ir a la vista previa y descargar ↓</a>
  </div>
  <div class="resultado" id="hoja-familiar">
   <div class="no-print"><button type="button" disabled={invalido} onClick={()=>{pintar();window.print()}}>Imprimir</button><button type="button" disabled={invalido} onClick={descargar}>Descargar PDF</button></div>
   {error&&<p role="alert" class="no-print">No se pudo descargar. Usá Imprimir y seleccioná Guardar como PDF.</p>}
   <canvas ref={canvas} width={1785} height={2526} role="img" aria-label="Vista previa de la hoja A4 con los datos del formulario"/>
  </div>
 </div>
}
