export const meses='Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(' ');
export function dias(m){
 const inicio=(new Date(Date.UTC(2027,m-1,1)).getUTCDay()+6)%7;
 return Array.from({length:new Date(Date.UTC(2027,m,0)).getUTCDate()},(_,i)=>[i+1,(inicio+i)%7,Math.floor((inicio+i)/7)]);
}
export function importes(valor){
 if(!valor.trim())return [];
 const filas=valor.trim().split('\n').map(s=>s.split(';').map(x=>x.trim()));
 if(filas.length>10||filas.some(r=>r.length!==3||!r[0]||r[0].length>18||r.slice(1).some(x=>!/^\d{1,8}([,.]\d{1,2})?$/.test(x))))return null;
 const centavos=x=>Math.round(Number(x.replace(',','.'))*100);
 return filas.map(([n,a,b])=>[n,centavos(a),centavos(b)]);
}
export function faltan(fecha,ahora=new Date()){
 const hoy=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Argentina/Cordoba'}).format(ahora);
 return (Date.parse(fecha)-Date.parse(hoy))/86400000;
}
const dibujos={
 comparador:'M-25-20H5L27 2 2 27-25 0ZM-15-10a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
 'calendario-familiar':'M-26-18H26V23H-26ZM-26-6H26M-13-26V-12M13-26V-12M-11 7L-3 15 12 0',
 meriendas:'M0-12C-33-32-29 19-9 23L0 20 9 23C29 19 33-32 0-12ZM0-12Q1-29 18-26Q16-15 0-12',
 tareas:'M-24 25L-19 7 12-24 25-11-6 20ZM-19 7L-6 20M6-18L19-5',
 'gastos-mensuales':'M-26-16H20V20H-26ZM-26-16L12-25V-16M26-7H6V9H26ZM13 1h2',
 'cuenta-regresiva':'M-21 1a21 21 0 1 0 42 0a21 21 0 1 0-42 0M0-13V1L12 8M-25-17L-15-26M25-17L15-26',
 uniformes:'M-10-20Q0-6 10-20L28-9 20 4 13 0V22H-13V0L-20 4-28-9Z',
 mochila:'M-20 24V-7Q-20-20 0-20T20-7V24ZM-8-19V-26H8V-19M-13 3H13V17H-13Z',
 tarjetas:'M-25 19V-19H25V19ZM-16 7Q-11-4-6 7M-15-7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M1-5H17M1 5H14',
 rotulos:'M0-15Q-14-25-27-18V18Q-12 11 0 21Q12 11 27 18V-18Q14-25 0-15V21',
 stickers:'M0-26L8-9 26-8 13 5 17 24 0 15-17 24-13 5-26-8-8-9Z',
 minicalendarios:'M-21-19H21V22H-21ZM-21-6H21M-10-25V-13M10-25V-13M-10 3H10M-10 12H3',
 minihorarios:'M-23 0a23 23 0 1 0 46 0a23 23 0 1 0-46 0M0-15V0L-12 8'
};
export function complemento(out,r,valor,ink,mini){
 const {id,nombre}=r, azul='#172e40';
 const precios=id==='comparador', filas=importes(precios||id==='gastos-mensuales'?valor:'');
 out.replaceChildren();
 if(!mini){
  document.querySelector('#imprimir').disabled=!filas;
  document.querySelector('#estado').textContent=filas?'1 hoja A4':'Revisá las líneas. Usá un concepto de hasta 18 caracteres y dos importes sin separador de miles.';
  if(!filas)return;
 }
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 700 990');out.append(svg);
 function add(tag,attrs,value){
  const el=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  if(value!==undefined)el.textContent=value;
  svg.append(el);
 }
 const color=i=>ink?'white':['#ffe09c','#bcebdc','#ffd1c2','#dcd7ff','#cfe5ff'][i%5];
 const caja=(x,y,width,height,fill='white',rx=10)=>add('rect',{x,y,width,height,fill,rx,stroke:azul});
 const linea=(x,y,w)=>add('path',{d:'M'+x+' '+y+'h'+w,stroke:'#718496'});
 const medida=document.createElement('canvas').getContext('2d');
 function t(x,y,v,z=18,w=600){
  medida.font='600 '+z+'px Arial,sans-serif';
  add('text',{x,y,fill:azul,'font-family':'Arial,sans-serif','font-size':z,'font-weight':600,'text-anchor':'middle',...(medida.measureText(String(v)).width>w?{textLength:w,lengthAdjust:'spacingAndGlyphs'}:{})},v);
 }
 function art(x,y,s,i,key=id){
  add('path',{d:dibujos[key],transform:'translate('+x+' '+y+') scale('+s+')',fill:color(i),stroke:azul,'stroke-width':2.5,'stroke-linejoin':'round','stroke-linecap':'round'});
 }
 add('circle',{cx:54,cy:53,r:19,fill:'#ffbe37'});
 add('path',{d:'M48 47v3m12-3v3M46 56q8 10 16 0',transform:'rotate(-12 54 53)',fill:'none',stroke:azul,'stroke-width':2.8,'stroke-linecap':'round'});
 add('text',{x:82,y:65,fill:'#204fc5','font-family':'Georgia,serif','font-size':36,'letter-spacing':-2,'font-weight':700},'Aulita');
 t(385,62,nombre,26,375);art(626,53,1,1);
 t(350,960,'aulita.com.ar    •    Vuelta a clases 2027',15);
 function tabla(x,y,w,h,cols,rows,labels){
  const cw=w/cols,ch=h/rows;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   caja(x+i*cw,y+j*ch,cw,ch,j?'white':color(i),0);
   if(!j)t(x+(i+.5)*cw,y+ch*.63,labels[i],Math.min(17,ch*.57),cw-6);
  }
 }
 if(precios||id==='gastos-mensuales'||id==='tareas'){
  const tareas=id==='tareas';
  t(350,130,tareas?'Semana del __________ al __________':precios?'Precios en pesos por la misma cantidad de cada producto':'Mes ___________________    •    Importes en pesos');
  tabla(35,165,630,tareas?744:588,4,tareas?14:11,tareas?['Materia','Tarea','Entrega','Hecha']:precios?['Útil','Librería A','Librería B','Menor precio']:['Rubro','Presupuesto','Pago real','Saldo']);
  if(tareas)return;
  const pesos=n=>'$ '+(n/100).toLocaleString('es-AR',{maximumFractionDigits:2});
  const sum=[0,0,0];
  filas.forEach(([n,a,b],j)=>{
   t(114,253+j*588/11,n,16,145);
   [a,b,precios?Math.min(a,b):a-b].forEach((v,i)=>{
    t(271+i*157.5,253+j*588/11,pesos(v),16,145);sum[i]+=v;
   });
  });
  caja(35,774,630,64,color(1));t(114,812,'Totales');
  sum.forEach((v,i)=>t(271+i*157.5,812,filas.length?pesos(v):'________',17,143));
  t(350,885,precios?'Ahorro frente a la librería más barata de las dos':'Saldo positivo = disponible   •   Saldo negativo = exceso',17);
  if(precios)t(350,923,filas.length?pesos(Math.min(sum[0],sum[1])-sum[2]):'____________',23);
  else linea(40,925,620);
 }else if(id==='calendario-familiar'){
  t(350,137,meses[+valor-1]+' 2027',28);
  tabla(35,165,630,665,7,7,['Lun','Mar','Mié','Jue','Vie','Sáb','Dom']);
  for(const [d,c,f] of dias(+valor))t(55+c*90,284+f*95,d);
  t(350,870,'Para recordar');linea(40,912,620);
 }else if(id==='meriendas'){
  for(let i=0;i<5;i++){
   const y=114+i*128;
   caja(35,y,630,113,color(i));art(106,y+40,.8,i+2);
   t(106,y+90,['Lunes','Martes','Miércoles','Jueves','Viernes'][i]);
   caja(180,y+7,478,99);t(305,y+35,'Merienda');t(543,y+35,'Bebida');
   linea(201,y+80,214);linea(461,y+80,166);
  }
  t(350,790,'Lista de compras',23);
  for(let i=0;i<3;i++){linea(38,833+i*42,290);linea(370,833+i*42,290)}
 }else if(id==='cuenta-regresiva'){
  const [lugar,fecha]=valor.split('|');
  const n=fecha?faltan(fecha):null;
  caja(35,123,630,150,color(1));
  t(350,174,fecha?lugar+'  ·  '+fecha.split('-').reverse().join('/'):'Mi primer día de clases',24);
  t(350,234,!fecha?'Fecha ____ / ____ / 2027':n<0?'Las clases ya empezaron':n===0?'¡Hoy empiezan las clases!':n===1?'Falta 1 día':'Faltan '+n+' días',31);
  t(350,322,'Tachá los días que ya pasaron. Empezá cuando falten 35 días.');
  for(let i=0;i<35;i++){
   const x=40+i%7*90,y=359+Math.floor(i/7)*94;
   caja(x,y,79,78,color(Math.floor(i/7)),22);t(x+40,y+48,35-i,25);
  }
  t(350,874,'Lo primero que quiero hacer en la escuela');linea(45,919,610);
 }else{
  const [cols,rows]=({uniformes:[3,8],mochila:[2,3],tarjetas:[2,4],rotulos:[2,3],stickers:[4,5],minicalendarios:[3,4],minihorarios:[2,2]})[id];
  const W=640/cols,H=840/rows;
  for(let i=0;i<cols*rows;i++){
   const x=35+i%cols*W,y=105+Math.floor(i/cols)*H,w=W-10,h=H-10,c=x+w/2;
   caja(x,y,w,h,color(i),id==='stickers'?42:10);
   if(id==='minicalendarios'){
    t(c,y+25,meses[i],19);caja(x+5,y+36,w-10,158);
    for(const [k,l] of [...'LMXJVSD'].entries())t(x+21+27*k,y+55,l,13);
    for(const [d,k,f] of dias(i+1))t(x+21+27*k,y+77+21*f,d,14);
   }else if(id==='minihorarios'){
    t(c,y+39,'Mi semana',22);tabla(x+8,y+65,w-16,330,5,6,['Lu','Ma','Mi','Ju','Vi']);
   }else if(id==='stickers'){
    art(c,y+55,1.28,i+1,['stickers','tareas','rotulos','minihorarios','meriendas'][i%5]);
    t(c,y+120,['¡Gran idea!','¡Lo lograste!','¡Qué avance!','¡Seguí así!','¡Buen trabajo!'][i%5],18,w-14);
   }else{
    const compacto=id==='uniformes';
    art(x+(compacto?25:42),y+(compacto?30:46),compacto ? .54 : .95,i+1);
    if(id==='mochila')add('circle',{cx:x+w-22,cy:y+22,r:9,fill:'white',stroke:azul});
    if(!compacto)t(c+22,y+51,id==='rotulos'?['Lengua','Matemática','Naturales','Sociales','Inglés','Arte'][i]:id==='mochila'?'Mi mochila':'¡Hola! Soy…',23,182);
    caja(x+(compacto?46:12),y+(compacto?9:83),w-(compacto?54:24),h-(compacto?18:95));
    const cx=c+(compacto?19:0),base=y+(compacto?36:125);
    t(cx,base,valor.trim()||'____________',compacto?15:21,compacto?135:260);
    t(cx,base+(compacto?31:51),id==='tarjetas'?'Me gusta __________________':'Curso __________',compacto?14:17,245);
    if(h>240)t(c,y+231,id==='mochila'?'Escuela __________________':'Turno __________',17);
   }
  }
 }
}
