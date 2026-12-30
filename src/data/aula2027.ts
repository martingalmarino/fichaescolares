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

export const encuentros = [
 ['sobre-mi','Todo sobre mí','Dibujate y completá los cuadros que quieras compartir.','Mi retrato|Así me gusta que me llamen|Mi juego favorito|Algo que sé hacer|Me da curiosidad|Me ayuda que…','flor'],
 ['primer-dia','Mi primer día','Contá el día en tres escenas. Dibujá y escribí una frase por escena.','Cuando llegué|En el recreo|Al despedirme','casa'],
 ['bingo','Bingo para conocernos','Anotá un nombre por coincidencia. ¡Completá una fila con tres personas distintas!','Anda en bici|Le gusta leer|Canta|Sabe un chiste|Cuida plantas|Juega al fútbol|Le gusta pintar|Baila|Arma figuras','dado'],
 ['vacaciones','Postales de vacaciones','Ilustrá dos momentos del descanso, en casa o afuera. Escribí a quién le mandarías cada postal.','Una tarde que recuerdo|Algo que descubrí','sol'],
 ['metas','Mis metas para 2027','Elegí una meta pequeña y revisá tu avance dentro de un mes.','Quiero aprender a…|Esta semana voy a…|Voy a pedir ayuda a…|Sabré que avancé si…','estrella'],
 ['capsula','Cápsula del tiempo','Completá, doblá y guardá la hoja en un sobre hasta diciembre.','Hoy disfruto de…|Una pregunta para mi yo de diciembre|Creo que a fin de año…|Al abrir el sobre, ¿qué cambió?','luna'],
 ['entrevista','Entrevista en parejas','Túrnense para preguntar. Anotá o dibujá las respuestas de tu pareja.','¿Cómo te llamás?|¿Qué te hace reír?|¿Qué te gustaría inventar?|¿Qué libro elegirías?|¿A qué jugamos hoy?|¿En qué coincidimos?','lápiz'],
 ['deseos','Árbol de deseos','Escriban un deseo por hoja, recorten el contorno y armen una copa sobre un tronco de papel.','Para el grupo|Para el patio|Para el aula|Para aprender|Para compartir|Para cuidar','hoja'],
 ['convivencia','Acuerdos de convivencia','Piensen en una situación del aula. Escriban un acuerdo y ensayen cómo reparar un error.','Cuando alguien habla…|Si dos queremos lo mismo…|Si alguien queda afuera…|Si lastimamos a alguien…','mano'],
 ['emociones','Mis emociones','Dibujá una expresión en cada cuadro y anotá qué te ayuda en ese momento. Compartir es opcional.','Cuando siento alegría|Cuando siento enojo|Cuando siento miedo|Cuando siento tristeza','globos'],
 ['pasaporte','Pasaporte del aula','Visitá cada estación. Dibujá un sello y anotá un hallazgo antes de pasar a la siguiente.','Biblioteca|Rincón de arte|Pizarrón|Patio|Mesa de juegos|Mi banco','libro'],
 ['tesoro','Búsqueda del tesoro','En equipo, dibujen cada pista sin mover los objetos. Elijan un hallazgo para mostrar al grupo.','Algo redondo|Una letra de tu nombre|Algo que haga ruido|Un objeto suave|Dos colores juntos|Nuestro tesoro','barco']
].map(([id,nombre,texto,valor,marca])=>({id,nombre,texto,valor:valor.replaceAll('|','\n'),marca,slug:'vuelta-a-clases-2027/'+id+'-2027'}));

export const organizacion = [
 ['grupos','Generador de grupos','Elegí cuántos equipos querés y sorteá grupos de tamaños equilibrados.'],
 ['bancos','Distribución de bancos','Elegí las columnas y ordená los nombres por fila desde el pizarrón.'],
 ['lista-alumnos','Lista de alumnos','Ordená los nombres y usá las cinco columnas para marcar entregas o tareas.']
].map(([id,nombre,texto])=>({id,nombre,texto,marca:'',slug:'vuelta-a-clases-2027/'+id+'-2027',
 valor:'Alma Bruno Clara Diego Emma Felipe Gala Hugo Inés Juan Lara Mateo Nina Olivia Pedro Rita'.split(' ').join('\n')}));

export const docentes = [
 ['presentacion-docente','Presentación docente','Presentate ante las familias y compartí cómo van a trabajar y comunicarse durante el año.','¡Hola, familias! Soy…|Algo que disfruto enseñar|Este año vamos a explorar…|Cómo pueden acompañarnos desde casa|Canal de contacto y horario de consulta'],
 ['reunion-padres','Primera reunión de padres','Prepará el encuentro con las familias y registrá acuerdos, responsables y fechas.','Bienvenida y presentación del grupo|Horarios, entradas y salidas|Materiales y canales de comunicación|Preguntas de las familias'],
 ['comunicaciones','Comunicaciones y notas','Recortá dos notas para el cuaderno de comunicaciones. Podés escribir un mensaje distinto en cada una.','Les recordamos que…|Para la próxima actividad necesitamos…'],
 ['entrega-materiales','Entrega de materiales','Registrá por estudiante qué útiles recibiste, qué falta y cuándo volver a consultar.','Cuadernos|Carpetas|Lápices|Papeles|Otros'],
 ['primera-semana','Planificación de la primera semana','Organizá cinco jornadas de bienvenida con una propuesta diaria, materiales y un cierre.','Recorrer la escuela en parejas|Armar un mural de intereses|Leer un cuento y cambiar el final|Acordar cómo cuidar el aula|Compartir un logro de la semana'],
 ['observaciones','Registro de observaciones','Anotá hechos concretos, apoyos y próximos pasos. Usá iniciales y guardá la hoja en privado.','Situación y consigna|Qué hizo o dijo el estudiante|Interacción con el grupo|Apoyo ofrecido y respuesta|Próximo paso y fecha de seguimiento'],
 ['intereses','Intereses del grupo','Preguntá qué les gustaría investigar y usá las respuestas para elegir un proyecto en común.','Un tema que quiero explorar|Una habilidad que puedo enseñar|Algo que me gustaría construir|Una pregunta que todavía tengo']
].map(([id,nombre,texto,valor])=>({id,nombre,texto,marca:'',slug:'vuelta-a-clases-2027/'+id+'-2027',valor:valor.replaceAll('|','\n')}));

export const extras = [
 ['comparador','Comparador de precios','Compará el precio de cada útil en dos librerías y calculá cuánto ahorrarías combinando compras.','Cuaderno;3500;3900|Carpeta;4200;4100|Lápices;2750;2600'],
 ['calendario-familiar','Calendario familiar','Elegí un mes de 2027 para anotar reuniones, turnos y actividades de toda la familia.','3'],
 ['meriendas','Meriendas escolares','Organizá la merienda y la bebida de cada día y armá la lista de compras.',''],
 ['tareas','Organizador de tareas','Anotá la materia, la consigna y la fecha de entrega. Marcá lo que terminaste.',''],
 ['gastos-mensuales','Gastos mensuales escolares','Sumá los gastos por rubro y compará el presupuesto del mes con lo que pagaste.','Transporte;25000;24000|Comedor;35000;36000|Materiales;8500;7900'],
 ['cuenta-regresiva','Cuenta regresiva para las clases','Elegí la jurisdicción y tachá una casilla por día durante las últimas cinco semanas.',''],
 ['uniformes','Etiquetas para uniformes','Personalizá 24 etiquetas para ropa. Usá soporte apto para tela según las indicaciones del fabricante.',''],
 ['mochila','Identificadores de mochila','Recortá seis identificadores y perforá el círculo. Usá iniciales y evitá datos de contacto visibles.',''],
 ['tarjetas','Tarjetas personales','Prepará ocho tarjetas para presentarte al grupo con tu nombre y algo que te guste.',''],
 ['rotulos','Rótulos para carpetas','Identificá seis materias con tu nombre y curso.',''],
 ['stickers','Stickers escolares','Recortá 20 mensajes de aliento para los trabajos. Podés usar papel autoadhesivo.',''],
 ['minicalendarios','Minicalendarios 2027','Recortá los doce meses del año para pegar en el cuaderno. La semana empieza el lunes.',''],
 ['minihorarios','Minihorarios escolares','Completá cuatro horarios de bolsillo con cinco días y cinco módulos cada uno.','']
].map(([id,nombre,texto,valor])=>({id,nombre,texto,marca:'',valor:valor.replaceAll('|','\n'),slug:'vuelta-a-clases-2027/'+id+'-2027'}));

export const kits = [
 ['kit-primero','Kit de primer grado','Mi primer día, todo sobre mí, rótulos y cuatro horarios para el cuaderno.','primer-dia sobre-mi rotulos minihorarios'],
 ['kit-inicial','Kit de nivel inicial','Rutinas visuales, panel del tiempo, emociones y tarjetas para la mochila.','rutinas tiempo emociones mochila'],
 ['kit-familias','Kit para familias','Organizá las meriendas y tareas. Incluye minicalendarios y etiquetas para la ropa.','meriendas tareas minicalendarios uniformes'],
 ['kit-decoracion','Kit de decoración del aula','Carteles de bienvenida y sectores, banda numérica y abecedario completo.','bienvenida sectores numeros abecedario'],
 ['kit-docente','Kit de primera semana docente','Plan de cinco días, presentación, reunión de padres, notas, materiales, observaciones e intereses.','primera-semana presentacion-docente reunion-padres comunicaciones entrega-materiales observaciones intereses']
].map(([id,nombre,texto,valor])=>({id,nombre,texto,valor,marca:'',slug:'vuelta-a-clases-2027/'+id+'-2027'}));

// El índice y los enlaces de regreso comparten el mismo destino.
export const seccionesAula = [
 {id:'aula', enlace:'Para el aula', titulo:'Preparar y decorar el aula', recursos:aula},
 {id:'encuentros', enlace:'Actividades para conocernos', titulo:'Actividades para conocernos', recursos:encuentros},
 {id:'organizacion', enlace:'Organizar el curso', titulo:'Organizar el curso', recursos:organizacion},
 {id:'docentes', enlace:'Primera semana docente', titulo:'Primera semana docente', recursos:docentes},
 {id:'kits', enlace:'Kits PDF', titulo:'Kits descargables en PDF', recursos:kits},
 {id:'complementos', enlace:'Más imprimibles', titulo:'Organización familiar y recortables', recursos:extras}
];
