export const aula = [
 ['banderines','Generador de banderines','Escribí una frase y recortá dos letras por hoja.','BIENVENIDOS','A'],
 ['bienvenida','Cartel de bienvenida','Recibí al grupo con un mensaje en tres líneas.','¡Hola, grupo!|Qué lindo volver|Aprendemos juntos','¡Hola!'],
 ['puerta','Cartel para la puerta','Identificá el grado, el turno y la sala.','2.º A|Turno mañana|Aula 4','2.º A'],
 ['cumples','Cumpleañero del aula','Anotá nombres y días a mano en los doce meses.','Cumpleaños de 2.º A','ENE'],
 ['abecedario','Abecedario para el aula','Recortá letras en mayúscula y minúscula con una palabra de ejemplo.','ABCDEFGHIJKLMNÑOPQRSTUVWXYZ','Ñ ñ'],
 ['numeros','Banda numérica','Uní las tiras de diez números. Elegí el primero de la serie de cien.','1','1 2 3'],
 ['tiempo','Panel del tiempo','Marcá el clima de hoy con un broche y anotá la fecha.','Soleado|Nublado|Lluvioso|Ventoso|Tormenta|Nevada','☀'],
 ['responsables','Responsables del aula','Asigná tareas por semana. Escribí los nombres en los renglones.','Biblioteca|Materiales|Plantas|Pizarrón|Calendario|Orden','Lun'],
 ['sectores','Carteles para sectores','Señalizá los rincones de la sala con tarjetas recortables.','Lectura|Arte|Juegos|Ciencias|Música|Construcción','Arte'],
 ['ruido','Semáforo del ruido','Mové una pinza al nivel de voz acordado para la actividad.','Silencio|Voz baja|Conversación','●'],
 ['rutinas','Rutinas visuales del aula','Ordená las tarjetas con pictogramas según la jornada.','Llegada|Lectura|Trabajo|Merienda|Juego|Salida','✎'],
 ['asistencia','Panel de asistencia diaria','Recortá las tarjetas de nombres y ubicalas en el panel al llegar.','Equipo 1|Equipo 2|Equipo 3|Equipo 4','✓']
].map(([id,nombre,texto,valor,marca])=>({id,nombre,texto,valor:valor.replaceAll('|','\n'),marca,slug:'vuelta-a-clases-2027/aula-'+id+'-2027'}));
