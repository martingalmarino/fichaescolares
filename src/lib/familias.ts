import type {Tipo} from '../data/familias';
export const tonos=['#ffda83','#bce6d7','#cddafa','#f8c8b7'];
export const etapas=['Mañana','Tarde','Noche'];
export const niveles=['Nivel inicial','1.º grado','2.º grado','3.º grado','4.º grado','5.º grado','6.º grado','7.º grado'];
export function sugerencias(tipo:Tipo,grado:number){
 if(tipo==='rutina')return ['Vestirme','Desayunar','Lavarme los dientes','Revisar la mochila','Almorzar','Descansar','Hacer la tarea','Jugar','Preparar los útiles','Elegir la ropa','Cenar','Leer antes de dormir'];
 if(tipo==='gastos')return ['Útiles','Cuadernos','Libros','Mochila','Uniforme','Calzado','Matrícula','Transporte','Comedor'];
 if(tipo!=='lista')return [];
 const base=['Lápices de colores','Goma de borrar','Sacapuntas','Tijera de punta redonda','Adhesivo en barra'];
 return grado===0?['Mochila','Vaso','Mantel individual','Toalla','Muda de ropa','Crayones','Pinturas','Pincel',...base]:
 ['Cartuchera','Lápiz negro',...base,'Regla','Cuaderno de comunicaciones',...(grado<4?['Cuaderno rayado','Cuaderno cuadriculado','Papel de colores']:['Carpeta','Hojas rayadas','Hojas cuadriculadas','Lapicera azul','Separadores','Escuadra','Transportador'])];
}
export function fila(nombre=''){return {nombre,cantidad:1,precio:'',listo:false,hora:''}}
export type Fila=ReturnType<typeof fila>;
export const precioValido=(v:string)=>v===''||/^\d{1,9}([,.]\d{0,2})?$/.test(v);
export const subtotal=(f:Fila)=>!precioValido(f.precio)?0:f.cantidad*Math.round(Number(f.precio.replace(',','.'))*100);
export const pesos=(centavos:number)=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS'}).format(centavos/100);
export function dibujarHoja(canvas:HTMLCanvasElement,tipo:Tipo,nombre:string,grado:string,materia:string,filas:Fila[],color:number,indice:number,a5:boolean){
 canvas.width=1785;canvas.height=2526;
 const c=canvas.getContext('2d')!;
 c.scale(3,3);
 const azul='#204fc5', tinta='#172e40', tono=tonos[color];
 function caja(x:number,y:number,w:number,h:number,fondo:string){c.fillStyle=fondo;c.fillRect(x,y,w,h)}
 function texto(s:string,x:number,y:number,tam:number,max:number,bold=false,centro=false,col=tinta){
  c.textAlign=centro?'center':'left';c.fillStyle=col;
  const fuente=(n:number)=>(bold?'bold ':'')+n+'px '+(tam>=24?'Georgia,serif':'Arial,sans-serif');
  c.font=fuente(tam);
  const ancho=c.measureText(s).width;
  if(ancho>max)c.font=fuente(Math.max(10,tam*max/ancho));
  c.fillText(s,x,y,max);
 }
 function linea(x:number,y:number,w:number){caja(x,y,w,.8,'#9faebb')}
 function check(x:number,y:number,ok:boolean){
  c.strokeStyle=tinta;c.lineWidth=1;c.strokeRect(x,y,13,13);
  if(ok){c.beginPath();c.moveTo(x+2,y+6);c.lineTo(x+6,y+10);c.lineTo(x+12,y+2);c.stroke()}
 }
 caja(0,0,595,842,'white');
 if(tipo==='tapas'){
  if(a5){c.translate(87.5,123.5);c.scale(420/595,595/842);c.setLineDash([5,5]);c.strokeRect(0,0,595,842);c.setLineDash([])}
  caja(34,34,527,774,tono);
  c.save();c.beginPath();c.rect(34,34,527,774);c.clip();
  for(let i=0;i<6;i++){
   c.fillStyle=[azul,tinta,'#fffdf6'][i%3];c.beginPath();
   c.arc(50+i*103,80+(i%2)*75,68,0,Math.PI*2);c.fill();
   caja(40+i*103,660+i%2*60,70,170,c.fillStyle);
  }
  c.restore();caja(62,260,471,355,'#fffdf6');
  texto(materia||'Mi cuaderno',298,367,44,418,true,true);
  linea(113,407,370);texto(nombre,298,475,23,412,true,true);texto(grado,298,527,17,390,false,true,azul);
  return;
 }
 texto('Aulita',42,58,25,120,true,false,azul);texto('CICLO 2027',465,54,12,90,true);
 if(tipo==='separadores'){
  caja(540,105+indice*106,22,100,tono);texto(String(indice+1),551,160+indice*106,15,18,true,true);
  caja(75,100,447,134,tono);texto(materia||'Materia',299,173,40,405,true,true);
  texto([nombre,grado].filter(Boolean).join(' · '),299,209,15,405,false,true);
  texto('Fecha',78,278,13,65,true);texto('Tema',168,278,13,220,true);texto('Hoja',475,278,13,50,true);
  for(let i=0;i<14;i++)linea(75,291+i*36,447);
 }else{
  texto(tipo==='lista'?'Lista de útiles':tipo==='gastos'?'Gastos escolares':'Mi rutina diaria',42,114,35,511,true);
  texto([nombre,grado].filter(Boolean).join(' · '),42,146,15,510);
  if(tipo==='rutina'){
   etapas.forEach((etapa,i)=>{
    const y=170+i*202;caja(42,y,511,32,tonos[i]);texto(etapa,55,y+22,16,300,true);
    filas.slice(i*4,i*4+4).forEach((f,j)=>{
     const z=y+59+j*39;check(55,z-12,false);texto(f.hora||'__:__',86,z,14,60);texto(f.nombre,160,z,15,380);linea(53,z+9,487);
    });
   });
  }else{
   const gasto=tipo==='gastos';
   caja(42,171,511,36,tono);
   texto(gasto?'Pago':'Tengo',48,194,12,48,true);texto(gasto?'Concepto':'Material',108,194,13,180,true);
   texto('Cant.',gasto?325:480,194,12,55,true);if(gasto)texto('Subtotal (ARS)',402,194,12,138,true);
   filas.forEach((f,i)=>{
    const y=230+i*(gasto?33:27);check(58,y-12,f.listo);texto(f.nombre,108,y,14,gasto?202:350);
    texto(String(f.cantidad),gasto?330:485,y,14,38);if(gasto)texto(pesos(subtotal(f)),402,y,13,145);
    linea(42,y+8,511);
   });
   if(gasto&&filas.some(f=>!precioValido(f.precio))){
    texto('Presupuesto incompleto. Revisá los precios.',42,720,17,500,true);
   }else if(gasto){
    texto('Total   '+pesos(filas.reduce((s,f)=>s+subtotal(f),0)),42,716,20,503,true);
    texto('Falta pagar   '+pesos(filas.reduce((s,f)=>s+(f.listo?0:subtotal(f)),0)),42,751,18,503,true,false,azul);
   }else texto('Para conseguir: '+filas.filter(f=>!f.listo).length+' de '+filas.length+' materiales',42,758,15,500,true);
  }
 }
 linea(42,785,511);texto('aulita.com.ar',42,806,11,110,true,false,azul);
}
