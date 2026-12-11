/* Datos de ejemplo con variación determinista; sustituir por el registro real. */
window.DIAS = [
  {
    id: 'jue-29', nombre: 'JUE', fecha: '29 OCT', minutosMovil: 780, foto: null, datosEjemplo: true,
    minutosPorHora: [47,53,54,40,22,1,0,3,27,33,36,40,40,32,34,32,37,48,41,36,42,23,28,31],
    emociones: [
      { hora: 0.5, emocion: 'Emoción', inventada: false }, { hora: 5.5, emocion: 'Calma', inventada: false },
      { hora: 12.5, emocion: 'Agobio', inventada: false }, { hora: 20.5, emocion: 'Desesperanza', inventada: false }
    ]
  },
  {
    id: 'vie-30', nombre: 'VIE', fecha: '30 OCT', minutosMovil: 720, foto: null, datosEjemplo: true,
    minutosPorHora: [43,48,50,37,22,1,0,3,25,30,32,36,36,29,31,32,33,48,38,33,38,21,26,28],
    emociones: [
      { hora: 2, emocion: 'Felicidad', inventada: false }, { hora: 12.5, emocion: 'Alegría', inventada: false },
      { hora: 10.5, emocion: 'Agotamiento', inventada: false }, { hora: 4.5, emocion: 'Calma', inventada: false }
    ]
  },
  {
    id: 'sab-31', nombre: 'SÁB', fecha: '31 OCT', minutosMovil: 840, foto: null, datosEjemplo: true,
    minutosPorHora: [49,56,57,42,25,1,0,3,32,34,41,42,42,33,36,37,38,56,43,42,43,27,29,32],
    emociones: [
      { hora: 22.5, emocion: 'Diversión', inventada: false }, { hora: 0, emocion: 'Emoción', inventada: false },
      { hora: 20, emocion: 'Irritación', inventada: false }, { hora: 11.5, emocion: 'Agobio', inventada: false }
    ]
  },
  {
    id: 'dom-01', nombre: 'DOM', fecha: '1 NOV', minutosMovil: 675, foto: null, datosEjemplo: true,
    minutosPorHora: [39,48,44,37,20,1,0,3,25,27,32,32,36,26,31,29,30,43,33,33,34,21,23,28],
    emociones: [
      { hora: 10.5, emocion: 'Indiferencia', inventada: false }, { hora: 5, emocion: 'Calma', inventada: false },
      { hora: 19, emocion: 'Desánimo', inventada: false }, { hora: 19.5, emocion: 'Temor', inventada: false }
    ]
  },
  {
    id: 'lun-02', nombre: 'LUN', fecha: '2 NOV', minutosMovil: 900, foto: null, datosEjemplo: true,
    minutosPorHora: [51,60,59,49,26,1,0,4,33,36,43,43,48,34,41,38,44,57,49,44,45,28,30,37],
    emociones: [
      { hora: 9.5, emocion: 'Agotamiento', inventada: false }, { hora: 19.5, emocion: 'Irritación', inventada: false },
      { hora: 12, emocion: 'Agobio', inventada: false }, { hora: 19, emocion: 'Desesperanza', inventada: false }
    ]
  },
  {
    id: 'mar-03', nombre: 'MAR', fecha: '3 NOV', minutosMovil: 640, foto: null, datosEjemplo: true,
    minutosPorHora: [39,44,40,34,18,1,0,3,23,27,30,33,33,24,28,26,30,40,34,30,35,19,23,26],
    emociones: [
      { hora: 20, emocion: 'Temor', inventada: false }, { hora: 11.5, emocion: 'Alegría', inventada: false },
      { hora: 20.5, emocion: 'Desánimo', inventada: false }, { hora: 9.5, emocion: 'Indiferencia', inventada: false }
    ]
  },
  {
    id: 'mié-04', nombre: 'MIÉ', fecha: '4 NOV', minutosMovil: 760, foto: null, datosEjemplo: true,
    minutosPorHora: [46,52,53,39,23,1,0,3,26,32,34,39,39,30,33,34,35,46,40,35,40,23,27,30],
    emociones: [
      { hora: 1, emocion: 'Emoción', inventada: false }, { hora: 21.5, emocion: 'Diversión', inventada: false },
      { hora: 2.5, emocion: 'Felicidad', inventada: false }
    ]
  }
];

window.DATOS_SEMANA = {
  /* El reloj semanal conserva el perfil de minutos medios por hora. */
  minutosMovilPorHora: [44,52,50,39,22,1,0,3,27,31,35,37,39,29,33,32,35,48,39,36,39,23,26,30]
};
