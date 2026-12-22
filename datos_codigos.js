// =========================================================================
// BASE DE DATOS DE CÓDIGOS DE FALLA
// Etapas válidas: "Comunicación", "Sensado", "Potencia", "Alimentación", "Frigorífico"
// =========================================================================

const CODIGOS_DATA = [
  {
    codigo: "E1",
    etapa: "Comunicación",
    titulo: "Error de comunicación entre evaporador y condensador",
    revision: "1. Verifica voltaje entre Neutro (N) y Señal (S) en bornera (debe oscilar en CD). 2. Revisa continuidad y sulfatación en el cable de señal. 3. Inspecciona optoacopladores y resistencias en circuito de comunicación.",
    solucion: "Reemplazar cableado de señal dañado, apretar terminales o reparar etapa de comunicación (optoacopladores/diodo Zener) en tarjeta.",
    herramientas: "Multímetro digital, desarmador aislado"
  },
  {
    codigo: "E2 / F1",
    etapa: "Sensado",
    titulo: "Falla en sensor de temperatura ambiente (Evaporador)",
    revision: "1. Desconecta el sensor de la tarjeta. 2. Mide su resistencia a temperatura ambiente y compárala en la pestaña Calculadoras. 3. Revisa que el conector no esté sulfatado.",
    solucion: "Reemplazar el sensor NTC por uno del mismo valor nominal (generalmente 5 kΩ o 10 kΩ).",
    herramientas: "Multímetro, termómetro digital"
  },
  {
    codigo: "E3 / F2",
    etapa: "Sensado",
    titulo: "Falla en sensor de pozo / serpentín (Evaporador)",
    revision: "1. Extrae el sensor del tubo de cobre. 2. Mide resistencia en ohmios y aplica calor con la mano para ver si baja su resistencia suavemente.",
    solucion: "Sustituir sensor de pozo defectuoso y aplicar pasta térmica en el bulbo.",
    herramientas: "Multímetro, pasta térmica"
  },
  {
    codigo: "P0 / P1",
    etapa: "Potencia",
    titulo: "Protección de módulo IPM o sobrecorriente en compresor",
    revision: "1. Desconecta el compresor (U-V-W) y mide resistencia entre bobinas (deben ser iguales). 2. Mide aislamiento a tierra. 3. Revisa capacitores electrolíticos grandes y módulo IPM en tarjeta exterior.",
    solucion: "Si las bobinas están bien, reparar fuente/IPM de tarjeta Inverter; si está a tierra, reemplazar compresor.",
    herramientas: "Multímetro, megóhmetro, osciloscopio"
  },
  {
    codigo: "E6 / H6",
    etapa: "Alimentación",
    titulo: "Falla de motor ventilador interior (Sin retroalimentación PG/FG)",
    revision: "1. Gira la turbina con la mano para verificar que no esté amarrada. 2. Revisa el capacitor del motor (si es AC) o los 5V/15V del sensor Hall (si es DC/PG).",
    solucion: "Cambiar capacitor de ventilador, lubricar/cambiar bujes o reemplazar motor fan.",
    herramientas: "Multímetro con capacitómetro"
  },
  {
    codigo: "EC / F0",
    etapa: "Frigorífico",
    titulo: "Falta de refrigerante o fuga en el sistema",
    revision: "1. Conecta manómetros y revisa presión de succión. 2. Busca manchas de aceite en tuercas flare y válvulas. 3. Calcula el Sobrecalentamiento en la pestaña Calculadoras.",
    solucion: "Localizar y reparar fuga, hacer vacío profundo con vacuómetro y cargar refrigerante por peso.",
    herramientas: "Manómetros, bomba de vacío, báscula, detector de fugas"
  }
];
