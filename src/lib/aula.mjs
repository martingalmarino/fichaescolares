import {complemento} from './complementos.mjs';
import {aula,encuentros,extras,kits,docentes} from '../data/aula2027';
import {fichaDocente} from './docentes.mjs';
import {organizar} from "./organizacion.mjs";

export function dibujar(out, id, valor, ahorro=false, preview=false,actividad="",completo=false){
 const extra=extras.find(item=>item.id===id);
 if(extra)return complemento(out,extra,valor,ahorro,preview);
 const kit=kits.find(item=>item.id===id);
 if(kit){
  out.replaceChildren();
  const ids=kit.valor.split(' ');
  for(const key of preview?ids.slice(0,1):ids){
   const pieza=[...aula,...encuentros,...extras,...docentes].find(r=>r.id===key);
   const bloque=document.createElement('div');
   out.append(bloque);
   dibujar(bloque,key,pieza.valor,ahorro,true,encuentros.includes(pieza)?[pieza.nombre,pieza.marca,pieza.texto].join('|'):'',!preview);
   bloque.replaceWith(...bloque.children);
  }
  if(!preview)document.querySelector('#estado').textContent=out.childElementCount+' hojas A4';
  return;
 }
 const ficha=docentes.find(item=>item.id===id);
 if(ficha)return fichaDocente(out,id,ficha.nombre,valor,ahorro,preview,ficha.valor.split('\n').length);
 if(["grupos","bancos","lista-alumnos"].includes(id))return organizar(out,id,valor,ahorro,preview);
 const input={value:valor,defaultValue:preview?valor:document.querySelector('#contenido').defaultValue}, ink={checked:ahorro};
 const words='avión barco casa dado estrella flor gato hoja isla jirafa kilo luna mano nube ñandú oso pato queso río sol tren uva vaso wifi xilófono yacaré zapato'.split(' ');
 function render(){
  out.replaceChildren();
  let lines=input.value.trim().split('\n').map(x=>x.trim()), items=lines, cols=2, rows=3, title='', big=false;
  const single=['banderines','numeros','cumples','abecedario'].includes(id);
  let error=!!(!actividad)&&(lines.some(x=>!x||Array.from(x).length>(id==='banderines'?32:id==='abecedario'?27:26))||(single&&lines.length!==1)||lines.length>(id==='asistencia'?40:input.defaultValue.split('\n').length)||(!single&&id!=='asistencia'&&lines.length!==input.defaultValue.split('\n').length));
  if(id==='numeros')error=!/^\d{1,3}$/.test(input.value.trim())||+input.value>900;
  if(!preview){document.querySelector("#imprimir").disabled=error;
  document.querySelector('#estado').textContent=error?'Revisá el formato y la cantidad de líneas. Usá textos breves, sin líneas vacías (máximo 26 letras por renglón).':'';
  if(error&&!actividad)return;}
  switch(id){
   case 'banderines': items=Array.from(lines[0].toUpperCase().replace(/\s/g,''));cols=1;rows=2;break;
   case 'bienvenida':case 'puerta':cols=1;big=true;break;
   case 'cumples':title=lines[0];items='Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(' ');rows=4;break;
   case 'abecedario':items=Array.from(lines[0]);cols=3;break;
   case 'numeros':items=Array.from({length:100},(_,i)=>String(+lines[0]+i));cols=10;rows=10;break;
   case 'tiempo':title='Hoy es ____ / ____   ·   ¿Cómo está el día?';break;
   case 'responsables':title='Semana del ____ al ____';break;
   case 'ruido':title='¿Qué voz usamos?';cols=1;break;
   case 'asistencia':items=['Presentes','Ausentes',...lines];break;
  }
  const [nombre,icono,consigna]=actividad.split('|');
  if(actividad){cols=items.length===9?3:items.length<=3?1:2;rows=items.length/cols;title=nombre}
  let svg;
  function add(tag,attrs,value){
   const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
   if(value!==undefined)node.textContent=value;
   svg.append(node);
  }
  const navy='#173957';
  const medida=document.createElement('canvas').getContext('2d');
  function text(x,y,str,size,w){
   add('text',{x,y,fill:navy,'text-anchor':'middle','font-family':'Arial, sans-serif','font-weight':700,'font-size':size},str);
   const el=svg.lastChild;
   medida.font='700 '+size+'px Arial,sans-serif';
   const largo=medida.measureText(String(str)).width;
   if(largo>w)el.setAttribute('font-size',size*w/largo);
  }
  items.forEach((v,i)=>{
   if(preview && !completo && i>=cols*rows)return;
   let pos=i%(cols*rows);
   if(id==='asistencia'){cols=1;rows=2;if(i>=2){cols=2;rows=6;pos=(i-2)%12}}
   if(!pos){
    svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 700 990');out.append(svg);
    const left=title?34:288;
    add('circle',{cx:left+18,cy:36,r:17,fill:ink.checked?'white':'#ffbe37',stroke:ink.checked?navy:'none'});
    add('path',{transform:'translate('+left+' 18) rotate(-12 18 18)',d:'M13 12v3m10-3v3M11 21q7 9 14 0',fill:'none',stroke:'#172e40','stroke-width':2.6,'stroke-linecap':'round'});
    add('text',{x:left+39,y:46,fill:ink.checked?navy:'#204fc5','font-family':'Georgia,serif','font-size':32,'letter-spacing':-1.75,'font-weight':700},'Aulita');
    if(title)text(420,44,title,24,465);
    text(350,961,'aulita.com.ar    •    '+out.childElementCount,15,600);
   }
   const W=640/cols,H=860/rows,x=30+pos%cols*W,y=70+Math.floor(pos/cols)*H,c=x+W/2,m=y+H/2;
   const fill=ink.checked?'white':['#ffdf98','#bcebdd','#ffd1c2','#dcd7ff'][id==='numeros'?Math.floor(i/10)%4:i%4];
   function art(key,X,Y,s){
    const paths={
     sol:'M-18 0a18 18 0 1 0 36 0a18 18 0 1 0-36 0M0-23v-8M0 23v8M23 0h8M-23 0h-8M17 17l6 6M-17 17l-6 6M17-17l6-6M-17-17l-6-6',
     nube:'M-18 10a11 11 0 1 1 2-22a16 16 0 0 1 31 1a11 11 0 1 1 2 21Z',
     viento:'M-28-9H7a8 8 0 1 0-8-8M-23 1H20a7 7 0 1 0-7-7M-26 11H6a8 8 0 1 1-8 8',
     globos:'M-13 9C-53-28 18-40-13 9Q-3 15-12 28M12 2C-22-37 53-38 12 2Q3 12 15 24',
     libro:'M0-14Q-14-23-28-18V17Q-14 12 0 21Q14 12 28 17V-18Q14-23 0-14V21',
     flor:'M0 28V4Q-29 16-15-5Q-36-23-9-20Q0-42 9-20Q36-23 15-5Q29 16 0 4M0 25Q-19 25-19 12Q-4 12 0 25',
     estrella:'M0-28L8-9 29-8 13 6 18 27 0 16-18 27-13 6-29-8-8-9Z',
     casa:'M-28-2L0-26 28-2H21V24H6V6H-6V24H-21V-2Z',
     barco:'M-29 8H29L18 23H-18ZM0 8V-28L22 1H0M-5-20L-22 1H-5Z',
     avión:'M-30-2L-7-7 8-28 14-27 8-6 26-5 31-13 34-12 32 7 7 6 14 27 8 28-7 7-30 3Z',
     dado:'M-23-23H23V23H-23ZM-14-14h2v2h-2ZM12 12h2v2h-2ZM-1-1h2v2h-2Z',
     hoja:'M-20 19Q-35-20 23-26Q30 31-20 19L11-12M-20 19l-6 7',
     lápiz:'M-26 26L-21 8 13-26 27-12-7 22ZM6-19L20-5M-21 8L-7 22',
     taza:'M-24-9H14V10Q14 24-5 24T-24 10ZM14-5H21A8 8 0 0 1 21 11H14M-13-17v-9M0-17v-9',
     salida:'M0-24H-23V24H0M-10 0H29L15-13M29 0L15 13',
     luna:'M10-27A28 28 0 1 0 26 15Q-13 19 10-27Z',
     gato:'M-22-6L-24-24-9-15Q0-18 9-15L24-24 22-6Q31 23 0 23T-22-6M-9-2v3M9-2v3M-3 7h6L0 10Z',
     isla:'M-30 22Q0 2 30 22ZM0 13Q2-3-6-15Q-18-8-27-10Q-21-23-6-15Q7-30 19-13Q4-17-6-15',
     jirafa:'M-8 27V-10L-21-20-8-18V-27M9-27V-18L22-20 12-8Q27 8 9 8V27ZM0-10v3M-7 9h5v4h-5Z',
     kilo:'M-26 24L-18-11H18L26 24ZM-9-11V-23H9V-11M-8 12V-3L-13 2M1-3V12M1 6L9-2M1 6L10 12',
     mano:'M-13 23L-28-1Q-26-8-15 1V-18Q-12-24-8-18V-4-26Q-4-31 0-26V-5-22Q4-27 8-22V-3-14Q14-19 16-14V9L10 23Z',
     ñandú:'M-25 5Q-27-13 4-5L9-22Q15-31 22-22L30-18 17-15 14 5Q2 16-25 5M-11 10V26H-4M3 10V26H10',
     oso:'M-21-11A9 9 0 1 1-10-21H10A9 9 0 1 1 21-11Q34 23 0 23T-21-11M-9-6v2M9-6v2M-5 7H5L0 12Z',
     pato:'M-30 0L-7 4Q-12-26 11-22Q20-21 20-12L31-8 18-4Q24 22-4 22Q-23 22-30 0M10-13h2',
     queso:'M-28 1L13-22 28-5V20H-28ZM-28 1L28-5M-16 10h3M6 7h4M17 14h2',
     río:'M-28-5L-12-24 0-8 12-21 28-5H6Q34 7 1 14L20 26H-24Q-35 11-4 6L-8-5Z',
     tren:'M-20-25H20V15H-20ZM-13-18H13V-4H-13ZM-10 6h2M10 6h2M-11 15L-22 27M11 15L22 27',
     uva:'M0-10Q2-26 19-24Q17-12 0-10M-20-10H20Q31 5 14 6Q16 16 7 17Q0 36-7 17Q-16 16-14 6Q-31 5-20-10ZM-14 6H14M-6-9V6M6-9V6M0 6V16',
     vaso:'M-20-25H20L14 25H-14ZM-17-4Q0 4 17-4',
     wifi:'M-30-10Q0-36 30-10M-21 0Q0-18 21 0M-12 11Q0 0 12 11M-3 21H3L0 24Z',
     xilófono:'M-26-23H-17V23H-26ZM-12-19H-3V19H-12ZM2-15H11V15H2ZM16-11H25V11H16Z',
     yacaré:'M-31 0L-14-12-8-8 0-15 8-9 13-16 17-5 31-3 28 9H-16ZM12 2H29M-9 9v7M5 9v7',
     zapato:'M-26-18H-5Q2 0 22 0Q30 2 28 17H-26ZM-26 10H28M-2-10L-9-5M5-4L-1 1',
     check:'M-24 0L-7 18 25-20-7 7Z'
    };
    const tr='translate('+X+' '+Y+') scale('+s+')';
    add('circle',{cx:X,cy:Y,r:38*s,fill:'white'});
    const draw=(d,color)=>add('path',{transform:tr,d,fill:ink.checked?'white':color,stroke:navy,'stroke-width':2.4,'stroke-linejoin':'round','stroke-linecap':'round'});
    draw(paths[key]||paths.estrella,key==='sol'?'#ffbe37':['#ff8875','#7dd7bf','#ffbe37','#95bbff'][i%4]);
    if(key==='nube'&&id==='tiempo')draw(['','','M-15 16l-4 9M0 16l-4 9M15 16l-4 9','','M0 11l-8 10h8l-3 12 14-16H3l4-6Z','M-12 16v10m-5-5h10M12 16v10m-5-5h10'][i]||'M0 0','#ffbe37');
   }
   if(actividad){
    if(!i){
     add('rect',{x:32,y:75,width:636,height:108,rx:24,fill});
     art(icono,89,129,1.1);
     let line='',base=112;
     for(const word of consigna.split(' ')){
      if((line+word).length>48){text(398,base,line,18,485);base+=23;line=''}
      line+=word+' ';
     }
     text(398,base,line,18,485);
     text(350,220,'Nombre __________________________________     Fecha ___________',17,605);
    }
    const h=690/rows,t=240+Math.floor(i/cols)*h;
    if(id==='deseos'){
     add('path',{d:'M'+(x+10)+' '+(t+h-12)+'q0 '+(24-h)+' '+(W-20)+' '+(24-h)+'q0 '+(h-24)+' '+(20-W)+' '+(h-24)+'Z',stroke:navy,fill,'stroke-dasharray':'6 4'});
     text(c,t+h*.42,v,20,W-110);
     add('path',{d:'M'+(c-89)+' '+(t+h*.61)+'h160',stroke:navy});
     return;
    }
    add('rect',{x:x+6,y:t+6,width:W-12,height:h-12,rx:18,fill,stroke:navy});
    add('rect',{x:x+10,y:t+54,width:W-20,height:h-64,rx:14,fill:'white'});
    text(c,t+38,v,21,W-36);
    if(id==='pasaporte')add('circle',{cx:c,cy:t+117,r:46,stroke:navy,fill:'none','stroke-dasharray':'4 4'});
    const count=['metas','capsula','convivencia','entrevista'].includes(id)?Math.floor((h-74)/42):1;
    for(let j=0;j<count;j++)add('path',{d:'M'+(x+29)+' '+(t+h-38-j*42)+'h'+(W-58),stroke:'#667e90'});
    return;
   }
   if(id==='banderines'){
    add('polygon',{points:[c-220,y+6,c+220,y+6,c+220,y+310,c,y+420,c-220,y+310].join(' '),fill,stroke:navy});
    add('path',{d:'M130 '+(y+40)+'h440',stroke:navy,'stroke-dasharray':'8 5'});
    art("estrella",c,y+350,.7);text(c,y+274,v,260,390);return;
   }
   const gap=id==='numeros'?0:5;
   add('rect',{x:x+gap,y:y+gap,width:W-gap*2,height:H-gap*2,rx:gap*4,fill,stroke:navy});
   if(id==='abecedario'){art(words[i],c,m-75,1.15);text(c,m+40,v+' '+v.toLowerCase(),80,W-30);text(c,m+99,words[i],32,W-30)}
   else if(['responsables','cumples'].includes(id)){
    art(id==='cumples'?'globos':['libro','lápiz','flor','casa','sol','check'][i],x+39,y+34,.59);text(c+24,y+44,v,27,W-92);
    for(let j=1;j<=4;j++)add('path',{d:'M'+(x+20)+' '+(y+48+j*(H-65)/4)+'h'+(W-40),stroke:navy});
   }else if(id==='tiempo'||id==='rutinas'){
    art((id==='tiempo'?['sol','nube','nube','viento','nube','nube']:['casa','libro','lápiz','taza','dado','salida'])[i],c,m-32,1.65);text(c,m+83,v,36,W-28);
   }else if(id==='ruido'){
    add('circle',{cx:120,cy:m,r:55,stroke:navy,fill:ink.checked?'white':['#ff817a','#ffda49','#71dfad'][i]});text(120,m+16,String(i),44,80);text(400,m+16,v,49,405);
   }else if(big||id==='sectores'||(id==='asistencia'&&i<2)){
    art((big?(id==='puerta'?['casa','sol','libro']:['sol','flor','estrella']):id==='sectores'?['libro','lápiz','dado','hoja','estrella','casa']:['check','casa'])[i],c,y+78,1.35);
    text(c,y+205,v,big?84:40,W-48);
   }else text(c,id==='asistencia'&&i<2?y+66:m+(big?28:12),v,big?96:40,W-(gap?32:8));
  });
  if(!preview)document.querySelector('#estado').textContent=out.childElementCount+' hoja(s) A4';
 }
 render();
}
