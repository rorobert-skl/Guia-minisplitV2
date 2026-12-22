// =========================================================================
// GUÍA RÁPIDA DE DIAGNÓSTICO DE TARJETAS INVERTER
// Etapas: "En Frío", "Fuentes DC", "Señales"
// =========================================================================

const INVERTER_DATA = [
  {
    etapa: "En Frío",
    titulo: "1. Puente Rectificador y Etapa PFC (Sin corriente)",
    herramienta: "Multímetro en escala de Diodos",
    pasos: [
      "Descarga los capacitores principales antes de medir.",
      "Puente Rectificador: Punta roja en (-) y negra en (~) y (~) debe marcar ~0.5V. Punta negra en (+) y roja en (~) y (~) debe marcar ~0.5V. En sentido inverso debe dar OL.",
      "IGBT / MOSFET PFC: Mide entre Colector y Emisor (o Drenador y Surtidor); no debe haber cortocircuito (0 Ω). Verifica también el diodo rápido de recuperación."
    ]
  },
  {
    etapa: "En Frío",
    titulo: "2. Prueba de Módulo IPM (6 mediciones clave)",
    herramienta: "Multímetro en escala de Diodos",
    pasos: [
      "Desconecta el compresor (terminales U, V, W).",
      "Punta negra al positivo del bus DC (P) y punta roja a U, V y W por separado: cada una debe marcar entre 0.35V y 0.65V (valores equilibrados).",
      "Punta roja al negativo del bus DC (N) y punta negra a U, V y W por separado: cada una debe marcar entre 0.35V y 0.65V.",
      "Si alguna fase marca 0.00V (corto) o infinito (OL), el módulo IPM está dañado."
    ]
  },
  {
    etapa: "En Frío",
    titulo: "3. Bobinas y Aislamiento del Compresor Inverter",
    herramienta: "Multímetro en Ohmios (Ω)",
    pasos: [
      "Mide resistencia entre U-V, V-W y U-W: las tres lecturas deben ser exactamente iguales (típicamente entre 0.8 Ω y 3.5 Ω según capacidad).",
      "Mide continuidad entre cada pin (U, V, W) y una tubería de cobre raspada (carcasa): debe marcar infinito (OL). Si marca resistencia, el compresor está aterrizado."
    ]
  },
  {
    etapa: "Fuentes DC",
    titulo: "4. Bus DC y Fuentes Conmutadas (Con voltaje)",
    herramienta: "Multímetro en Voltaje Directo (VDC)",
    pasos: [
      "Bus Principal (Capacitores grandes): En reposo con 220V AC debe medir ~310V DC. Al arrancar el compresor con PFC activo sube a 340V–380V DC.",
      "Línea de 15V DC: Alimenta los drivers internos del módulo IPM. Si cae por debajo de 13.5V, el IPM se protege (error P0/P1).",
      "Línea de 12V DC: Alimenta relevadores, válvula de 4 vías y motor swing.",
      "Línea de 5V / 3.3V DC: Alimenta el microcontrolador, memoria EEPROM y sensores NTC."
    ]
  },
  {
    etapa: "Señales",
    titulo: "5. Comunicación Serial (S-N), Cruce por Cero y Fan DC",
    herramienta: "Multímetro / Osciloscopio / Probador",
    pasos: [
      "Comunicación (S y N): Con multímetro en VDC, la aguja/lectura debe oscilar constantemente entre 0V y ~24V-50V DC. Si queda fija en 0V o fija en alto, revisa optoacopladores y resistencias limitadoras.",
      "Cruce por cero (Zero-Crossing): Debe entregar tren de pulsos de 120 Hz (en red de 60 Hz) hacia el microcontrolador.",
      "Ventilador BLDC (5 cables): Verifica +310V DC (cable rojo), GND (negro), +15V DC control (blanco), Vsp velocidad variable 0–6V (amarillo) y retorno FG pulsos Hall (azul)."
    ]
  }
];
