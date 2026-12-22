export const dias=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
export const tonos=['#ffda83','#bce6d7','#cddafa','#f8c8b7'];
export const materias=['Matemática','Lengua','Ciencias Naturales','Ciencias Sociales','Inglés','Educación Física','Música','Artes Visuales','Tecnología','Mi carpeta'];
export function dibujar(canvas:HTMLCanvasElement, horario:boolean, datos:Record<string,string>, cantidad:number, bloques:number, color:number){
 const c=canvas.getContext('2d')!;
 const w=horario?842:595,h=horario?595:842;
 canvas.width=w*3;canvas.height=h*3;c.scale(3,3);
 const tinta='#172e40', azul='#204fc5', claro='#8292a2';
 function rect(x:number,y:number,a:number,b:number,fondo:string){
  c.fillStyle=fondo;c.fillRect(x,y,a,b);
 }
 function linea(x:number,y:number,X:number,Y:number){
  c.strokeStyle=claro;c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
 }
 function texto(t:string,x:number,y:number,size:number,max:number,centro=false,bold=false,serif=false,col=tinta){
  c.fillStyle=col;c.textAlign=centro?'center':'left';
  c.font=(bold?'bold ':'')+size+'px '+(serif?'Georgia,serif':'Arial,sans-serif');
  c.fillText(t,x,y,max);
 }
 function sol(x:number,y:number,r:number){
  c.save();c.translate(x,y);c.scale(r/40,r/40);c.rotate(-.16);
  c.fillStyle='#ffbe37';c.beginPath();c.arc(0,0,39,0,Math.PI*2);c.fill();
  c.strokeStyle=tinta;c.lineWidth=5;c.lineCap='round';c.beginPath();
  for(const d of [-12,12]){c.moveTo(d,-11);c.lineTo(d,-5)}
  c.moveTo(-15,6);c.quadraticCurveTo(0,24,15,6);c.stroke();c.restore()
 }
 rect(0,0,w,h,'white');sol(52,48,13);texto('Aulita',72,55,20,95,false,true,true,azul);
 texto('CICLO 2027',w-111,52,11,75,false,true);
 linea(40,h-58,w-40,h-58);texto('aulita.com.ar',40,h-39,10,115,false,true);
 if(!horario){
  const fondo=tonos[color];
  texto(datos.materia?.trim()||'Mi carpeta',w/2,158,50,w-86,true,true,true);
  for(let j=0;j<6;j++) for(let k=0;k<11;k++) rect(97+k*40,215+j*40,2,2,'#c5cbd3');
  c.save();c.translate(w/2,320);c.rotate(-.12);
  rect(-95,-96,197,204,tinta);rect(-99,-101,197,204,fondo);
  for(let j=0;j<5;j++)rect(-110,-73+j*35,24,8,tinta);
  sol(6,0,56);c.restore();
  ['Nombre y apellido','Escuela','Grado o sala','Docente'].forEach((s,i)=>{
   const y=501+i*69;
   texto(s,64,y,11,200,false,true,false,azul);
   texto(datos['d'+i]||'',64,y+25,17,466);
   linea(64,y+32,w-64,y+32);
  });
  return;
 }
 texto('Mi horario semanal',40,108,34,333,false,true,true);
 texto(datos.d0||'Nombre: __________________',402,104,14,240);
 texto(datos.d2||'Grado: __________',662,104,14,139);
 const ancho=(762-86)/cantidad, alto=332/bloques;
 texto('Hora',83,162,13,78,true,true);
 for(let d=0;d<cantidad;d++){
  const x=126+d*ancho;
  rect(x+2,137,ancho-4,36,tonos[d%4]);texto(dias[d],x+ancho/2,160,13,ancho-6,true,true);
  linea(x,135,x,507);
 }
 linea(40,135,802,135);linea(40,135,40,507);linea(802,135,802,507);
 for(let b=0;b<bloques;b++){
  const y=175+b*alto;linea(40,y,802,y);
  texto(datos['h'+b]||'',83,y+alto/2+4,11,78,true);
  for(let d=0;d<cantidad;d++){
   const s=datos[b+'-'+d]||'', x=126+(d+.5)*ancho;
   const k=s.indexOf(' ',Math.max(0,Math.floor(s.length/2)-5));
   if(s.length>14 && k>0){
    texto(s.slice(0,k),x,y+alto/2-3,12,ancho-7,true,true);
    texto(s.slice(k+1),x,y+alto/2+11,12,ancho-7,true,true);
   }else texto(s,x,y+alto/2+4,12,ancho-7,true,true);
  }
 }
 linea(40,507,802,507);
 texto(datos.nota||'Recordatorios:',40,529,12,760);
}
