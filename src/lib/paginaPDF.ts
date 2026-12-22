// Una página A4 con una imagen JPEG. Las posiciones de xref se miden en bytes.
export function paginaPDF(jpeg:Uint8Array, ancho:number, alto:number) {
 const [w,h] = ancho>alto ? [841.89,595.28] : [595.28,841.89];
 const partes:BlobPart[]=[];
 const posiciones:number[]=[];
 let largo=0;
 function poner(valor:string|Uint8Array) {
  const bytes = typeof valor==='string' ? new TextEncoder().encode(valor) : new Uint8Array(valor);
  partes.push(bytes); largo+=bytes.byteLength;
 }
 function objeto(n:number,contenido:string) {
  posiciones.push(largo); poner(n+' 0 obj\n'+contenido+'\nendobj\n');
 }
 poner('%PDF-1.4\n');
 objeto(1,'<< /Type /Catalog /Pages 2 0 R >>');
 objeto(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 objeto(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Hoja 4 0 R >> >> /Contents 5 0 R >>`);
 posiciones.push(largo);
 poner(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${ancho} /Height ${alto} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
 poner(jpeg);poner('\nendstream\nendobj\n');
 const dibujo=`q ${w} 0 0 ${h} 0 0 cm /Hoja Do Q`;
 objeto(5,`<< /Length ${dibujo.length} >>\nstream\n${dibujo}\nendstream`);
 const inicio=largo;
 poner('xref\n0 6\n0000000000 65535 f \n');
 for(const pos of posiciones) poner(String(pos).padStart(10,'0')+' 00000 n \n');
 poner('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+inicio+'\n%%EOF\n');
 return new Blob(partes,{type:'application/pdf'});
}
