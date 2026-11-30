// ============================================================
// Página «Miembros de la red».
//
// Se muestra en este orden: División estudiantil, Comité de honor y el
// directorio con el resto de los miembros (solo nombre y afiliación).
//
// `apellidos` se usa para ordenar por primer apellido.
// `inst` es la clave de la institución en src/data/instituciones.js
// (null si aún no se conoce la afiliación).
// `rol` (opcional): 'honor' (va en Comité de honor) o 'comite' (etiqueta
// «Comité ejecutivo» en el directorio).
// ============================================================

// Líneas de la División estudiantil
export const DIVISION_ESTUDIANTIL = [
  'ACV Social',
  'Huella de Carbono',
  'Huella de Agua',
  'Economía Circular',
  'ACV Energías',
  'DAP y Ecoetiquetado',
  'Nuevos enfoques de ACV',
];

export const MIEMBROS = [
  { nombre: 'Claudia Alanís Ramírez', apellidos: 'Alanís Ramírez', inst: 'UAEMEX', rol: 'comite' },
  { nombre: 'Elsa Gabriela Alvarado Díaz', apellidos: 'Alvarado Díaz', inst: 'UANL' },
  { nombre: 'Lea Álvarez Chagoya', apellidos: 'Álvarez Chagoya', inst: 'CADIS', rol: 'comite' },
  { nombre: 'Joel Bonales', apellidos: 'Bonales', inst: 'EARTHSHIFT' },
  { nombre: 'Juan Pablo Chargoy Amador', apellidos: 'Chargoy Amador', inst: 'CADIS', rol: 'comite' },
  { nombre: 'Claudia Alicia Cortés Escobedo', apellidos: 'Cortés Escobedo', inst: 'IPN' },
  { nombre: 'Ariana Cruz Olayo', apellidos: 'Cruz Olayo', inst: 'UAEMEX' },
  { nombre: 'Carlos Escamilla Alvarado', apellidos: 'Escamilla Alvarado', inst: 'UANL', rol: 'comite' },
  { nombre: 'Denise Yeazul Fernández Rojas', apellidos: 'Fernández Rojas', inst: 'II_UNAM' },
  { nombre: 'Carlos García Bustamante', apellidos: 'García Bustamante', inst: 'ENES_MORELIA' },
  { nombre: 'Lizbeth Estefanía García Segura', apellidos: 'García Segura', inst: 'II_UNAM' },
  { nombre: 'Griselda González Cardoso', apellidos: 'González Cardoso', inst: 'UAM' },
  { nombre: 'Leonor Patricia Güereca Hernández', apellidos: 'Güereca Hernández', inst: 'II_UNAM', rol: 'honor' },
  { nombre: 'Sirenia López Gil', apellidos: 'López Gil', inst: 'UABJ' },
  { nombre: 'Rosa Cristina Meza Ramírez', apellidos: 'Meza Ramírez', inst: 'II_UNAM' },
  { nombre: 'Luis Ramiro Miramontes Martínez', apellidos: 'Miramontes Martínez', inst: 'UANL' },
  { nombre: 'José Núñez González', apellidos: 'Núñez González', inst: 'ENES_MORELIA' },
  { nombre: 'José Israel Olivares', apellidos: 'Olivares', inst: 'II_UNAM' },
  { nombre: 'Alejandro Padilla-Rivera', apellidos: 'Padilla-Rivera', inst: 'II_UNAM', rol: 'comite' },
  { nombre: 'María Guadalupe Paredes Figueroa', apellidos: 'Paredes Figueroa', inst: 'UDEM', rol: 'comite' },
  { nombre: 'Pasiano Rivas García', apellidos: 'Rivas García', inst: 'UANL', rol: 'comite' },
  { nombre: 'Adriana Rivera Huerta', apellidos: 'Rivera Huerta', inst: 'II_UNAM', rol: 'comite' },
  { nombre: 'Santiago Rodríguez', apellidos: 'Rodríguez', inst: null, rol: 'comite' },
  { nombre: 'Julio César Sacramento Rivero', apellidos: 'Sacramento Rivero', inst: 'UADY' },
  { nombre: 'Amalia Sojo', apellidos: 'Sojo', inst: 'EARTHSHIFT' },
  { nombre: 'Nydia Suppen Reynaga', apellidos: 'Suppen Reynaga', inst: 'CADIS', rol: 'honor' },
  { nombre: 'Andrés Antonio Torres Acosta', apellidos: 'Torres Acosta', inst: 'TEC_QRO' },
];
