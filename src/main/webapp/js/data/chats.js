// Conversaciones de ejemplo (en el futuro: respuesta de una API)
const chatMessages = {
  grupo1: [
    { me: false, text: 'Hola a todos! Alguien sabe si hay que llevar herramientas?', time: 'Laura · 11:20' },
    { me: false, text: 'Yo llevo una pala pequeña por si acaso', time: 'Marcos · 11:45' },
    { me: true,  text: 'La organización dijo que facilitan todo el material necesario', time: '12:02' },
    { me: false, text: 'Llevad guantes propios si tenéis, para más comodidad', time: 'Laura · 12:34' },
  ],
  ana: [
    { me: true,  text: 'Hola Ana, apuntado para el domingo en el Banco de Alimentos', time: '10:05' },
    { me: false, text: 'Genial! Quedamos a las 9:00 en la entrada principal', time: 'Ana · 10:18' },
    { me: true,  text: 'Perfecto, allí estaré', time: '10:20' },
    { me: false, text: 'Perfecto, nos vemos el domingo!', time: 'Ana · 10:21' },
  ],
  grupo2: [
    { me: false, text: 'El martes empezamos en el aula 3, planta baja', time: 'Profe Marta · Lun 9:00' },
    { me: false, text: 'Llevad el material de matemáticas', time: 'Profe Marta · Lun 9:02' },
    { me: true,  text: 'Entendido, gracias!', time: 'Lun 9:15' },
    { me: false, text: 'Nos vemos el martes 👋', time: 'Profe Marta · Lun 9:17' },
  ],
  carlos: [
    { me: false, text: 'Tienes info sobre el punto de encuentro?', time: 'Carlos · Lun 18:30' },
    { me: true,  text: 'Sí, es en el puente de La Grajera, lado sur', time: 'Lun 18:45' },
    { me: false, text: 'Ah perfecto, a qué hora quedamos exactamente?', time: 'Carlos · Lun 18:46' },
    { me: true,  text: 'A las 9:30, lo pone en la descripción de la actividad', time: 'Lun 18:50' },
  ],
  sistema: [
    { me: false, text: '¡Enhorabuena! Has ganado 80 puntos por la Reforestación Parque Ebro 🌿', time: 'Dom 14:00' },
    { me: false, text: 'Ya tienes 320 puntos acumulados. ¡Sigue así!', time: 'Dom 14:00' },
    { me: false, text: 'Recuerda que puedes canjear tus puntos por recompensas desde tu perfil 🎁', time: 'Dom 14:01' },
  ],
};
