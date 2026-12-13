/* Datos provisionales de Emo Time. Sustituye estos valores por los reales. */
window.EMO_TIME_DATA = {
  dias: [
    {
      id: 'jue-29', nombre: 'JUE', fecha: '29 OCT', minutosTotales: 780, foto: null, datosEjemplo: true,
      minutosPorHora: [47,53,54,40,22,1,0,3,27,33,36,40,40,32,34,32,37,48,41,36,42,23,28,31],
      emociones: [
        { hora: 0.5, emocion: 'Emoción', minutosMovil: 47, inventada: true },
        { hora: 5.5, emocion: 'Calma', minutosMovil: 1, inventada: true },
        { hora: 12.5, emocion: 'Agobio', minutosMovil: 40, inventada: true },
        { hora: 20.5, emocion: 'Desesperanza', minutosMovil: 42, inventada: true }
      ]
    },
    {
      id: 'vie-30', nombre: 'VIE', fecha: '30 OCT', minutosTotales: 720, foto: null, datosEjemplo: true,
      minutosPorHora: [43,48,50,37,22,1,0,3,25,30,32,36,36,29,31,32,33,48,38,33,38,21,26,28],
      emociones: [
        { hora: 2, emocion: 'Felicidad', minutosMovil: 50, inventada: true },
        { hora: 12.5, emocion: 'Alegría', minutosMovil: 36, inventada: true },
        { hora: 10.5, emocion: 'Agotamiento', minutosMovil: 32, inventada: true },
        { hora: 4.5, emocion: 'Calma', minutosMovil: 22, inventada: true }
      ]
    },
    {
      id: 'sab-31', nombre: 'SÁB', fecha: '31 OCT', minutosTotales: 840, foto: null, datosEjemplo: true,
      minutosPorHora: [49,56,57,42,25,1,0,3,32,34,41,42,42,33,36,37,38,56,43,42,43,27,29,32],
      emociones: [
        { hora: 22.5, emocion: 'Diversión', minutosMovil: 29, inventada: true },
        { hora: 0, emocion: 'Emoción', minutosMovil: 49, inventada: true },
        { hora: 20, emocion: 'Irritación', minutosMovil: 43, inventada: true },
        { hora: 11.5, emocion: 'Agobio', minutosMovil: 42, inventada: true }
      ]
    },
    {
      id: 'dom-01', nombre: 'DOM', fecha: '1 NOV', minutosTotales: 675, foto: null, datosEjemplo: true,
      minutosPorHora: [39,48,44,37,20,1,0,3,25,27,32,32,36,26,31,29,30,43,33,33,34,21,23,28],
      emociones: [
        { hora: 10.5, emocion: 'Indiferencia', minutosMovil: 32, inventada: true },
        { hora: 5, emocion: 'Calma', minutosMovil: 1, inventada: true },
        { hora: 19, emocion: 'Desánimo', minutosMovil: 33, inventada: true },
        { hora: 19.5, emocion: 'Temor', minutosMovil: 33, inventada: true }
      ]
    },
    {
      id: 'lun-02', nombre: 'LUN', fecha: '2 NOV', minutosTotales: 900, foto: null, datosEjemplo: true,
      minutosPorHora: [51,60,59,49,26,1,0,4,33,36,43,43,48,34,41,38,44,57,49,44,45,28,30,37],
      emociones: [
        { hora: 9.5, emocion: 'Agotamiento', minutosMovil: 36, inventada: true },
        { hora: 19.5, emocion: 'Irritación', minutosMovil: 44, inventada: true },
        { hora: 12, emocion: 'Agobio', minutosMovil: 48, inventada: true },
        { hora: 19, emocion: 'Desesperanza', minutosMovil: 49, inventada: true }
      ]
    },
    {
      id: 'mar-03', nombre: 'MAR', fecha: '3 NOV', minutosTotales: 640, foto: null, datosEjemplo: true,
      minutosPorHora: [39,44,40,34,18,1,0,3,23,27,30,33,33,24,28,26,30,40,34,30,35,19,23,26],
      emociones: [
        { hora: 20, emocion: 'Temor', minutosMovil: 35, inventada: true },
        { hora: 11.5, emocion: 'Alegría', minutosMovil: 33, inventada: true },
        { hora: 20.5, emocion: 'Desánimo', minutosMovil: 35, inventada: true },
        { hora: 9.5, emocion: 'Indiferencia', minutosMovil: 27, inventada: true }
      ]
    },
    {
      id: 'mié-04', nombre: 'MIÉ', fecha: '4 NOV', minutosTotales: 760, foto: null, datosEjemplo: true,
      minutosPorHora: [46,52,53,39,23,1,0,3,26,32,34,39,39,30,33,34,35,46,40,35,40,23,27,30],
      emociones: [
        { hora: 1, emocion: 'Emoción', minutosMovil: 52, inventada: true },
        { hora: 21.5, emocion: 'Diversión', minutosMovil: 23, inventada: true },
        { hora: 2.5, emocion: 'Felicidad', minutosMovil: 53, inventada: true }
      ]
    }
  ]
};

/* Descripción y cara por emoción; los retratos se pueden añadir después en assets/caras/. */
window.EMO_TIME_DATA.emociones = {
  'Emoción': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/emocion.jpg' },
  'Felicidad': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/felicidad.jpg' },
  'Calma': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/calma.jpg' },
  'Agotamiento': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/agotamiento.jpg' },
  'Indiferencia': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/indiferencia.jpg' },
  'Agobio': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/agobio.jpg' },
  'Alegría': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/alegria.jpg' },
  'Temor': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/temor.jpg' },
  'Desesperanza': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/desesperanza.jpg' },
  'Desánimo': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/desanimo.jpg' },
  'Irritación': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/irritacion.jpg' },
  'Diversión': { descripcion: '[por escribir]', fraseGigante: '[por escribir]', cara: 'assets/caras/diversion.jpg' }
};

/* Ficha editable por registro de emoción; sustituye los placeholders con los datos reales. */
window.EMO_TIME_DATA.dias.forEach(function (dia) {
  dia.emociones.forEach(function (entrada, index) {
    const ficha = window.EMO_TIME_DATA.emociones[entrada.emocion] || {};
    entrada.descripcion = entrada.descripcion || ficha.descripcion || '[por escribir]';
    entrada.fraseGigante = entrada.fraseGigante || ficha.fraseGigante || '[por escribir]';
    entrada.cara = entrada.cara || ficha.cara || 'assets/portada.jpg';
    entrada.motivo = entrada.motivo || '[por escribir]';
    entrada.motivoCorto = entrada.motivoCorto || '[por escribir]';
    entrada.minutosMovilDia = Number.isFinite(Number(entrada.minutosMovilDia))
      ? Number(entrada.minutosMovilDia) : dia.minutosTotales;
    entrada.minutosMovilHora = Number.isFinite(Number(entrada.minutosMovilHora))
      ? Number(entrada.minutosMovilHora) : entrada.minutosMovil;
    if (typeof entrada.usandoMovil !== 'boolean') entrada.usandoMovil = (index + Math.floor(entrada.hora)) % 2 === 0;
    entrada.minutosSeguidos = Number.isFinite(Number(entrada.minutosSeguidos))
      ? Number(entrada.minutosSeguidos) : (entrada.usandoMovil ? entrada.minutosMovilHora : 0);
    entrada.foto = entrada.foto || 'assets/portada.jpg';
    entrada.pendiente = Boolean(entrada.pendiente || entrada.descripcion === '[por escribir]' || entrada.fraseGigante === '[por escribir]' || entrada.motivo === '[por escribir]' || entrada.motivoCorto === '[por escribir]');
  });
});
