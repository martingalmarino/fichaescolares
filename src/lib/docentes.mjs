// Una misma hoja vectorial para la miniatura, la vista previa y la impresión.
const dibujos={
 'presentacion-docente':'M-32-25H32V14H-32ZM-12 14L-21 30M12 14L21 30M-20-12H12M-20 0H-3M14 5L27-8',
 'reunion-padres':'M-34-25H9V4H-14L-24 14V4H-34ZM-1 4V21H15L25 30V21H34V-8H9M-25-12H0M9 11H24',
 comunicaciones:'M-33-21H33V22H-33ZM-33-21L0 5L33-21M-33 22L-9-2M33 22L9-2',
 'entrega-materiales':'M-31-6H31V26H-31ZM-22-6V-28H-6V-6M-17-20H-7M4-6L16-30L26-25L17-6M-10 6H10V13H-10Z',
 'primera-semana':'M-29-23H29V27H-29ZM-29-9H29M-16-30V-16M16-30V-16M-12 7L-3 16L14-1',
 observaciones:'M-26-8A18 18 0 1 0 10-8A18 18 0 1 0-26-8M6 6L12 1L32 21L26 27ZM-17-9L-10-2L1-14',
 intereses:'M-11 12C-11 3-23 2-23-12A23 21 0 0 1 23-12C23 2 11 3 11 12ZM-9 20H9M-5 27H5M0 11V-1L-7-9M0-1L7-9'
};
export function fichaDocente(out,id,nombre,valor,ahorro,preview,cantidad){
 const lineas=valor.split('\n').map(s=>s.trim());
 out.replaceChildren();
 if(!preview){
  const max=id==='entrega-materiales'?10:44;
  const error=lineas.length!==cantidad||lineas.some(s=>!s||Array.from(s).length>max);
  document.querySelector('#imprimir').disabled=error;
  document.querySelector('#estado').textContent=error?
   'Completá '+cantidad+' líneas de hasta '+max+' caracteres cada una.':'1 hoja A4';
  if(error)return;
 }
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 700 990');
 out.append(svg);
 const azul='#172e40',paleta=['#ffe09c','#bcebdc','#ffd1c2','#dcd7ff','#cfe5ff'];
 const color=i=>ahorro?'white':paleta[i%5];
 function add(tag,attrs,value){
  const el=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  if(value!==undefined)el.textContent=value;
  svg.append(el);
  return el;
 }
 const medida=document.createElement('canvas').getContext('2d');
 function texto(x,y,value,size=17,width=580,center=false){
  const el=add('text',{x,y,fill:azul,'font-family':'Arial,sans-serif','font-size':size,'font-weight':600,'text-anchor':center?'middle':'start'},value);
  medida.font='600 '+size+'px Arial, sans-serif';
  if(medida.measureText(String(value)).width>width){
   el.setAttribute('textLength',width);
   el.setAttribute('lengthAdjust','spacingAndGlyphs');
  }
 }
 const caja=(x,y,width,height,fill,rx=12)=>add('rect',{x,y,width,height,fill,rx,stroke:azul});
 const raya=(x,y,w)=>add('path',{d:'M'+x+' '+y+'h'+w,stroke:'#738897'});
 function logo(y){
  add('circle',{cx:54,cy:y,r:19,fill:'#ffbe37'});
  add('path',{d:'M48 42v3m12-3v3M46 51q8 10 16 0',transform:'translate(0 '+(y-48)+') rotate(-12 54 48)',stroke:azul,'stroke-width':2.8,'stroke-linecap':'round',fill:'none'});
  add('text',{x:82,y:y+12,fill:'#204fc5','font-family':'Georgia,serif','font-size':36,'letter-spacing':-2,'font-weight':700},'Aulita');
 }
 function cabecera(y){
  logo(y);
  texto(382,y+9,nombre,26,370,true);
  add('path',{d:dibujos[id],transform:'translate(622 '+y+')',fill:color(Object.keys(dibujos).indexOf(id)),stroke:azul,'stroke-width':3,'stroke-linejoin':'round','stroke-linecap':'round'});
 }
 function campo(y,h,label,i){
  caja(35,y,630,h,color(i),14);
  texto(53,y+28,label,19,593);
  caja(40,y+41,620,h-46,'white',10);
  for(let a=y+h-23;a>y+64;a-=34)raya(58,a,584);
 }
 if(id==='comunicaciones'){
  lineas.forEach((v,i)=>{
   const y=i*495;
   cabecera(y+57);
   texto(38,y+119,'Para ______________________________________     Fecha ____ / ____ / ____');
   campo(y+142,220,v,i);
   texto(38,y+406,'Firma docente __________________      Firma familiar __________________');
   texto(350,y+454,'aulita.com.ar',14,200,true);
  });
  add('path',{d:'M32 495H668',stroke:azul,'stroke-dasharray':'7 6'});
  return;
 }
 cabecera(60);
 texto(38,125,id==='observaciones'?'Iniciales ____________      Curso ______________      Fecha ____ / ____ / ____':
  'Curso __________________      Docente __________________      Fecha ____ / ____');
 if(id==='entrega-materiales'){
  const widths=[193,87,87,87,87,89];
  let x=35;
  ['Estudiante',...lineas].forEach((v,i)=>{
   caja(x,155,widths[i],46,color(i),0);
   texto(x+widths[i]/2,184,v,16,widths[i]-10,true);
   x+=widths[i];
  });
  for(let j=0;j<16;j++){
   const y=201+j*37;
   caja(35,y,630,37,j%2&&!ahorro?'#eff6ff':'white',0);
   texto(41,y+24,j+1,13,18);
   let x=35;
   for(const width of widths.slice(0,-1)){
    x+=width;
    add('path',{d:'M'+x+' '+y+'v37',stroke:azul});
   }
  }
  texto(38,825,'R = recibido      P = pendiente      — = no se solicitó',16);
  texto(38,866,'Pendientes y fecha de revisión',18);
  raya(38,898,620);raya(38,931,620);
 }else if(id==='primera-semana'){
  lineas.forEach((v,i)=>{
   const y=151+i*157;
   caja(35,y,630,143,color(i));
   texto(50,y+29,'Día '+(i+1),19);
   texto(126,y+29,v,18,516);
   caja(40,y+42,620,96,'white');
   ['Inicio y desarrollo','Materiales','Cierre'].forEach((s,j)=>{
    const x=[53,350,508][j],w=[272,134,134][j];
    texto(x,y+65,s,15,w);
    raya(x,y+96,w);raya(x,y+125,w);
   });
  });
 }else if(id==='reunion-padres'){
  lineas.forEach((v,i)=>campo(151+i*132,120,v,i));
  texto(38,706,'Acuerdos para el próximo encuentro',21);
  ['Acción','Responsable','Plazo'].forEach((v,i)=>{
   const x=[35,336,525][i],w=[301,189,140][i];
   caja(x,728,w,42,color(i),0);
   texto(x+12,755,v);
   for(let j=0;j<4;j++)caja(x,770+j*39,w,39,'white',0);
  });
 }else if(id==='intereses'){
  lineas.forEach((v,i)=>campo(151+i*148,136,v,i));
  campo(747,178,'Proyecto del grupo y primer paso',4);
 }else{
  lineas.forEach((v,i)=>campo(151+i*157,145,v,i));
 }
 texto(350,958,'aulita.com.ar    •    Vuelta a clases 2027',15,500,true);
}
