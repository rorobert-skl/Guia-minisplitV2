// =========================================================================
// LISTA DE VIDEOS DE YOUTUBE (INSTALACIÓN, MANTENIMIENTO Y DIAGNÓSTICO)
// Para agregar un video nuevo, copia un bloque { ... }, pégalo y cambia:
// - titulo: El nombre que verás en la tarjeta
// - categoria: Debe ser "Instalación", "Mantenimiento" o "Diagnóstico"
// - url: Pega el link normal de YouTube o de YouTube Shorts
// - descripcion: Qué herramientas o pasos muestra el video
// =========================================================================

const VIDEOS_DATA = [
  {
    titulo: "Instalación completa de Minisplit (Evaporador, Condensador y Eléctrico)",
    categoria: "Instalación",
    url: "https://youtu" + ".be/LJUphkiFAzQ?si=7qADuNUSkYWaBApC",
    descripcion: "Guía paso a paso: perforación sin dañar dala, montaje de placa, cableado 220V con pastilla termomagnética, abocardado, vacío y prueba con jabón."
  },
  {
    titulo: "Cómo usar correctamente la bomba de vacío en Minisplit",
    categoria: "Instalación",
    url: "https://youtu" + ".be/44Qto2TVvI0?si=gyxxnjO8_FJdMXVa",
    descripcion: "Conexión de manómetros (manguera azul y amarilla), tiempos de vacío y reposo para descartar fugas, apertura de válvulas Allen y prueba de burbujas."
  },
  {
    titulo: "Cómo guardar el gas refrigerante (Pump Down) en el condensador",
    categoria: "Mantenimiento",
    url: "https://youtube" + ".com/shorts/B1kXm11e-lk?si=M6-ZmlJqkEerdcL8",
    descripcion: "Procedimiento rápido con manómetro y llaves Allen: cerrar válvula de alta (tubo delgado), esperar a que baje la aguja a 0 y cerrar succión antes de apagar."
  },
  {
    titulo: "Cómo desinstalar un Minisplit paso a paso sin perder el gas",
    categoria: "Mantenimiento",
    url: "https://youtube" + ".com/shorts/pyeaexcBU-g?si=szVCDpCTZfR47Ty0",
    descripcion: "Recolección de refrigerante cerrando alta y baja (30-40 seg), desconexión eléctrica segura y retiro de tuercas flare para desmontar unidades."
  },
  {
    titulo: "Así funciona tu minisplit (Ciclo de refrigeración y componentes)",
    categoria: "Diagnóstico",
    url: "https://youtube" + ".com/shorts/KrL2l041Nek?si=SIMozszQvzSHqJAe",
    descripcion: "Explicación clara del ciclo térmico: refrigerante, evaporador, compresor, condensador, válvula de expansión."
  }
];
