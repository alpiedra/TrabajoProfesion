// Datos de las actividades del mapa (en el futuro: respuesta de una API)
const popupData = {
  pin1: {tag:'Medioambiente',title:'Reforestación Parque Ebro',date:'Sáb 24 mayo',time:'9:00h',spots:'12 plazas',pts:'+80 pts',
    desc:'Jornada de plantación de árboles autóctonos en la ribera del Ebro. Trabajaremos en grupos para preparar el terreno, plantar y regar. Todo el material lo facilita la organización. Ropa cómoda y botas recomendadas.',
    org:'Asociación Verde Rioja', orgSub:'Medioambiente · Logroño',orgLetter:'V',
    imgColor:'#2d7a4a', imgColor2:'#4aaa6e', imgEmoji:'🌳'},
  pin2: {tag:'Social',title:'Banco de Alimentos Logroño',date:'Dom 25 mayo',time:'10:00h',spots:'5 plazas',pts:'+60 pts',
    desc:'Ayuda a clasificar y empaquetar alimentos donados para familias en situación de vulnerabilidad. Una mañana de trabajo en equipo con gran impacto social. No se requiere experiencia previa.',
    org:'Banco de Alimentos La Rioja', orgSub:'Social · Logroño',orgLetter:'B',
    imgColor:'#0d5c6e', imgColor2:'#1a9ab0', imgEmoji:'🤝'},
  pin3: {tag:'Medioambiente',title:'Limpieza del río Iregua',date:'Dom 1 jun',time:'9:30h',spots:'20 plazas',pts:'+70 pts',
    desc:'Recogida de residuos en las márgenes del río Iregua con la asociación RíoLimpio. Se proporcionan guantes, bolsas y pinzas. Actividad apta para todos los públicos, ideal para familias.',
    org:'RíoLimpio', orgSub:'Medioambiente · Calahorra',orgLetter:'R',
    imgColor:'#1a5c8a', imgColor2:'#3a9ad0', imgEmoji:'🌊'},
  pin4: {tag:'Educación',title:'Clases de refuerzo – Casco Viejo',date:'Mar 27 mayo',time:'17:00h',spots:'3 plazas',pts:'+50 pts',
    desc:'Imparte clases de apoyo escolar a niños y jóvenes del barrio del Casco Viejo. Se buscan voluntarios con nivel de bachillerato o superior en matemáticas, lengua o inglés. Sesiones de 1,5 horas.',
    org:'Fundación Igualdad Rioja', orgSub:'Educación · Logroño',orgLetter:'F',
    imgColor:'#8a4a10', imgColor2:'#c07030', imgEmoji:'📚'},
  pin5: {tag:'Cultura',title:'Guías voluntarios Museo La Rioja',date:'Sáb 31 mayo',time:'11:00h',spots:'8 plazas',pts:'+45 pts',
    desc:'Acompaña a visitantes en las salas del Museo de La Rioja los fines de semana. Se ofrece formación previa de dos horas. Ideal para personas con interés en historia, arte o patrimonio local.',
    org:'Museo de La Rioja', orgSub:'Cultura · Logroño',orgLetter:'M',
    imgColor:'#5a2d82', imgColor2:'#8a5ab8', imgEmoji:'🏛️'},
};

// Estilo por categoría (usado al crear voluntariados nuevos)
const CAT_INFO = {
  'Medioambiente': { cls: 'pin-medio',  c1: '#2d7a4a', c2: '#4aaa6e', emoji: '🌳' },
  'Social':        { cls: 'pin-social', c1: '#0d5c6e', c2: '#1a9ab0', emoji: '🤝' },
  'Educación':     { cls: 'pin-edu',    c1: '#8a4a10', c2: '#c07030', emoji: '📚' },
  'Cultura':       { cls: 'pin-cult',   c1: '#5a2d82', c2: '#8a5ab8', emoji: '🏛️' },
  'Deporte':       { cls: 'pin-dep',    c1: '#a02f4a', c2: '#d4627e', emoji: '⚽' },
  'Otro':          { cls: 'pin-otro',   c1: '#4a5e5a', c2: '#7a908c', emoji: '✨' },
};
