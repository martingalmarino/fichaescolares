export function repartir(nombres,n){
 const grupos=Array.from({length:n},()=>[]);
 nombres.forEach((nombre,i)=>grupos[i%n].push(nombre));
 return grupos;
}

export function organizar(out,id,valor,ahorro,preview){
 const grupos=id==='grupos', bancos=id==='bancos';
 const nombres=valor.split('\n').map(s=>s.trim()).filter(Boolean);
 const cantidad=preview?4:Number(document.querySelector('#cantidad')?.value||4);
 out.replaceChildren();
 if(!preview){
  const error=!nombres.length||nombres.length>40||nombres.some(s=>s.length>22)
   ?'Ingresá entre 1 y 40 nombres de hasta 22 caracteres cada uno.'
   :grupos&&cantidad>nombres.length?'Elegí menos grupos o agregá más nombres.':'';
  document.querySelector('#imprimir').disabled=!!error;
  document.querySelector('#estado').textContent=error||nombres.length+' estudiantes · 1 hoja A4';
  if(error)return;
 }
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 700 990');
 out.append(svg);
 const navy='#173957', colors=['#ffdf98','#bcebdd','#ffd1c2','#dcd7ff'];
 const color=i=>ahorro?'white':colors[i%4];
 function add(tag,attrs,value){
  const el=document.createElementNS(svg.namespaceURI,tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  if(value!==undefined)el.textContent=value;
  svg.append(el);
  return el;
 }
 function text(x,y,value,size,width){
  const el=add('text',{x,y,fill:navy,'font-family':'Arial,sans-serif','font-size':size,'font-weight':600,'text-anchor':'middle'},value);
  if(el.getComputedTextLength()>width){
   el.setAttribute('textLength',width);
   el.setAttribute('lengthAdjust','spacingAndGlyphs');
  }
 }
 const box=(x,y,width,height,fill,rx=10)=>add('rect',{x,y,width,height,fill,rx,stroke:navy});
 const path=(d,fill='none',transform='')=>add('path',{d,fill,transform,stroke:navy,'stroke-width':2.6,'stroke-linecap':'round','stroke-linejoin':'round'});
 add('circle',{cx:54,cy:48,r:19,fill:'#ffbe37'});
 path('M48 42v3m12-3v3M46 51q8 10 16 0','none','rotate(-12 54 48)');
 add('text',{x:82,y:60,fill:'#204fc5','font-family':'Georgia,serif','font-size':36,'letter-spacing':-2,'font-weight':700},'Aulita');
 text(368,59,grupos?'Equipos de trabajo':bancos?'Plano del aula':'Lista de alumnos',30,348);
 if(grupos){
  for(const [i,x] of [584,638,611].entries()){
   const y=i===2?48:34;
   add('circle',{cx:x,cy:y,r:10,fill:color(i),stroke:navy});
   path('M'+(x-17)+' '+(y+27)+'q17-32 34 0Z',color(i));
  }
 }else if(bancos){
  path('M570 38h72v12h-72ZM577 50v24h6V50M629 50v24h6V50',color(2));
  path('M590 38V22h34v16Z',color(1));
 }else{
  box(586,21,52,60,color(0),6);
  box(599,17,26,10,'white',3);
  path('M593 41l4 4 7-10m6 6h19M593 61l4 4 7-10m6 6h19');
 }
 text(350,111,'Curso _____________________     Turno ____________     Fecha ____ / ____ / ____',17,620);
 if(grupos){
  const h=778/Math.ceil(cantidad/2);
  repartir(nombres,cantidad).forEach((team,i)=>{
   const x=34+i%2*321,y=137+Math.floor(i/2)*h;
   box(x,y,310,h-12,color(i),16);
   text(x+155,y+32,'Equipo '+(i+1)+'   ·   '+team.length,21,270);
   box(x+8,y+47,294,h-67,'white');
   const step=(h-78)/Math.max(4,team.length);
   for(let j=0;j<Math.max(4,team.length);j++){
    const top=y+52+j*step;
    text(x+155,top+step*.55+6,team[j]||'',Math.min(22,step*.7),267);
    add('path',{d:'M'+(x+24)+' '+(top+step-2)+'h262',stroke:'#8296aa'});
   }
  });
 }else if(bancos){
  box(157,136,386,43,color(1));
  text(350,165,'PIZARRÓN',21,310);
  const w=640/cantidad,h=732/Math.max(3,Math.ceil(nombres.length/cantidad));
  nombres.forEach((name,i)=>{
   const x=30+i%cantidad*w,y=195+Math.floor(i/cantidad)*h;
   box(x+w*.31,y+h*.57,w*.38,h*.28,color(0),6);
   box(x+5,y,w-10,h*.64,color(Math.floor(i/cantidad)),8);
   const words=name.split(' ');
   const cut=w<300&&words.length>1?Math.ceil(words.length/2):0;
   const lines=cut?[words.slice(0,cut).join(' '),words.slice(cut).join(' ')]:[name];
   const size=Math.min(19,h*(cut ? .25 : .46));
   lines.forEach((line,j)=>text(x+w/2,y+h*.32+size*(.34+j-(lines.length-1)/2),line,size,w-21));
  });
 }else{
  const rows=Math.max(20,nombres.length),step=740/rows;
  box(35,140,630,44,color(1),0);
  text(194,169,'Apellido y nombre',20,240);
  for(let j=0;j<5;j++)text(378+j*64,169,String(j+1),18,55);
  for(let i=0;i<rows;i++){
   const y=184+i*step;
   box(35,y,630,step,i%2||ahorro?'white':'#eff6ff',0);
   text(55,y+step/2+5,String(i+1),14,32);
   text(210,y+step/2+5,nombres[i]||'',Math.min(18,step*.76),254);
  }
  for(const x of [75,345,409,473,537,601])add('path',{d:'M'+x+' 184v740',stroke:navy});
 }
 text(350,955,'aulita.com.ar    •    Vuelta a clases 2027',15,500);
}
