// =========================================================================
// BASE DE DATOS DE CÓDIGOS DE FALLA (MIRAGE, MIDEA, GREE, LG, SAMSUNG)
// Etapas válidas: "Comunicación", "Sensado", "Potencia", "Alimentación", "Frigorífico"
// =========================================================================

const CODIGOS_DATA = [
  {
    codigo: "E1 / CH05 / E101",
    marca: "Mirage / Midea / LG / Samsung",
    etapa: "Comunicación",
    titulo: "Error de comunicación entre evaporador y condensador",
    revision: "1. Verifica que ambos equipos reciban voltaje. 2. Revisa que los cables (1-2-3 / L-N-S) no estén cruzados, sulfatados o trozados. 3. Mide en VDC entre N y S (debe oscilar; si queda fijo en 0V o alto, falla circuito optoacoplador).",
    solucion: "Corregir orden de cableado, cambiar cable de señal continuo sin empalmes o reparar etapa de optoacopladores y resistencias en tarjeta.",
    herramientas: "Multímetro digital, desarmador aislado"
  },
  {
    codigo: "E2 / F1 / CH01 / E121",
    marca: "Mirage / Midea / Gree / LG / Samsung",
    etapa: "Sensado",
    titulo: "Falla en sensor de temperatura ambiente (Evaporador)",
    revision: "1. Desconecta el sensor de la tarjeta interior. 2. Mide su resistencia a temperatura ambiente y compárala en la pestaña Cálculos (NTC 5k/10k/15k). 3. Revisa que el conector no tenga humedad.",
    solucion: "Reemplazar el sensor NTC ambiente por uno del mismo valor nominal a 25 °C.",
    herramientas: "Multímetro, termómetro digital"
  },
  {
    codigo: "E3 / F2 / CH02 / E122",
    marca: "Mirage / Midea / Gree / LG / Samsung",
    etapa: "Sensado",
    titulo: "Falla en sensor de pozo / serpentín (Evaporador)",
    revision: "1. Extrae el bulbo metálico del portabulbo en el serpentín. 2. Mide ohmios y caliéntalo con la mano para confirmar que la resistencia baje de forma continua sin saltar a infinito.",
    solucion: "Sustituir sensor de pozo defectuoso y aplicar pasta térmica en el bulbo.",
    herramientas: "Multímetro, pasta térmica"
  },
  {
    codigo: "E4 / E5 / F3 / F4",
    marca: "Mirage / Midea / Gree",
    etapa: "Sensado",
    titulo: "Falla en sensores del condensador exterior (Ambiente o Serpentín)",
    revision: "1. Retira la tapa superior de la unidad exterior. 2. Desconecta los sensores del condensador y mide su resistencia en kΩ. 3. Revisa que los cables no estén mordidos por roedores o rozando tubería caliente.",
    solucion: "Reemplazar el termistor exterior abierto o en cortocircuito.",
    herramientas: "Multímetro, cinchos plásticos"
  },
  {
    codigo: "F5 / TP / CH61 / E251",
    marca: "Mirage / Midea / Gree / LG / Samsung",
    etapa: "Sensado",
    titulo: "Alta temperatura o falla en sensor de descarga del compresor",
    revision: "1. Mide el sensor de descarga (generalmente es NTC de 50 kΩ a 25 °C). 2. Si el sensor mide bien, revisa si el condensador está tapado de suciedad, ventilador lento o falta de refrigerante.",
    solucion: "Cambiar sensor de descarga de 50 kΩ o lavar condensador y corregir carga de gas.",
    herramientas: "Multímetro, hidrolavadora, manómetros"
  },
  {
    codigo: "E0 / F4 / CF / E162",
    marca: "Midea / Mirage / Gree / Samsung",
    etapa: "Alimentación",
    titulo: "Error de memoria EEPROM o configuración de tarjeta",
    revision: "1. Desconecta el equipo de la corriente por 5 minutos y vuelve a energizar. 2. Inspecciona visualmente la tarjeta en busca de humedad, sulfatación o regulador de 5V/3.3V inestable.",
    solucion: "Limpiar tarjeta con alcohol isopropílico, verificar fuente de 5V o reprogramar/reemplazar memoria EEPROM.",
    herramientas: "Multímetro, alcohol isopropílico, cepillo antiestático"
  },
  {
    codigo: "E2 (Midea) / ZC",
    marca: "Midea / Mirage",
    etapa: "Alimentación",
    titulo: "Error de detección de cruce por cero (Zero-Crossing)",
    revision: "1. Verifica voltaje de alimentación AC en la entrada de tarjeta. 2. Revisa resistencias divisoras de alto valor, puente rectificador pequeño y optoacoplador del circuito de cruce por cero.",
    solucion: "Reemplazar resistencias abiertas o el optoacoplador en la etapa de sincronía AC.",
    herramientas: "Multímetro, osciloscopio, cautín"
  },
  {
    codigo: "E3 / E6 / H6 / E154",
    marca: "Mirage / Midea / Gree / Samsung",
    etapa: "Alimentación",
    titulo: "Velocidad anormal o falla de motor ventilador interior (PG / BLDC)",
    revision: "1. Gira la turbina con la mano para descartar buje amarrado. 2. Si es motor AC con capacitor, mide el capacitor (1 a 2 µF). 3. Si es motor DC/PG, verifica alimentación (5V/15V/310V) y pulsos Hall (FG).",
    solucion: "Cambiar capacitor de fan, lubricar bujes o reemplazar motor ventilador interior.",
    herramientas: "Multímetro con capacitómetro"
  },
  {
    codigo: "F5 / L3 / CH67 / E458",
    marca: "Mirage / Gree / LG / Samsung",
    etapa: "Alimentación",
    titulo: "Bloqueo o falla de motor ventilador exterior (Condensador)",
    revision: "1. Verifica que las aspas giren libremente sin obstrucciones. 2. Mide el capacitor de arranque del fan (en On/Off) o los 310V DC / 15V DC en motores BLDC Inverter.",
    solucion: "Reemplazar capacitor dañado, cambiar motor ventilador exterior o reparar driver en tarjeta.",
    herramientas: "Multímetro, capacitómetro"
  },
  {
    codigo: "EC / F0 / CH38 / E554",
    marca: "Mirage / Midea / Gree / LG / Samsung",
    etapa: "Frigorífico",
    titulo: "Falta de refrigerante, fuga o tubería obstruida",
    revision: "1. Conecta manómetros en baja y verifica presión (en R-410A debe rondar 110–130 PSI en operación). 2. Busca rastros de aceite en tuercas flare y serpentines. 3. Calcula Sobrecalentamiento en Cálculos.",
    solucion: "Localizar y reparar fuga, hacer vacío por debajo de 500 micrones y cargar gas por peso.",
    herramientas: "Manómetros, bomba de vacío, báscula, agua jabonosa"
  },
  {
    codigo: "P0 / H5 / CH21 / E464",
    marca: "Mirage / Midea / Gree / LG / Samsung",
    etapa: "Potencia",
    titulo: "Protección de módulo IPM o sobrecorriente instantánea",
    revision: "1. Desconecta compresor (U-V-W) y haz las 6 mediciones de diodos en el IPM (ver guía Tarjetas Inverter). 2. Mide los 15V DC que alimentan al IPM. 3. Revisa bobinas del compresor y aislamiento a tierra.",
    solucion: "Si el IPM está en corto o falta voltaje de 15V, reparar tarjeta Inverter; si el compresor está aterrizado o amarrado, cambiar compresor.",
    herramientas: "Multímetro en diodos, megóhmetro"
  },
  {
    codigo: "P1 / PH / PL / E466",
    marca: "Mirage / Midea / Gree / Samsung",
    etapa: "Alimentación",
    titulo: "Protección por alto o bajo voltaje en red / Bus DC",
    revision: "1. Mide el voltaje de red AC en la acometida (debe estar dentro de ±10% del nominal). 2. Revisa que no haya falsos contactos en pastilla o bornera. 3. Mide el Bus DC (310V–380V) y las resistencias divisorias de sensado DC-Link.",
    solucion: "Corregir caída de tensión en instalación eléctrica o reemplazar resistencias desvalorizadas en sensado de voltaje.",
    herramientas: "Multímetro digital, pinza amperimétrica"
  },
  {
    codigo: "P2 / H4 / CH34 / E463",
    marca: "Mirage / Gree / LG / Samsung",
    etapa: "Potencia",
    titulo: "Protección por alta temperatura en compresor o disipador IPM",
    revision: "1. Verifica que el disipador de aluminio del IPM tenga pasta térmica fresca y tornillos bien apretados. 2. Revisa limpieza del serpentín exterior y giro del ventilador.",
    solucion: "Limpiar condensador, renovar pasta disipadora en módulo IPM o revisar carga de refrigerante.",
    herramientas: "Desarmador, pasta térmica disipadora"
  },
  {
    codigo: "P4 / H7 / E461 / E467",
    marca: "Mirage / Midea / Gree / Samsung",
    etapa: "Potencia",
    titulo: "Falla de arranque o desincronización del compresor Inverter",
    revision: "1. Verifica orden correcto de cables U, V, W hacia el compresor. 2. Mide resistencia entre bobinas (deben ser idénticas). 3. Revisa capacitores electrolíticos del Bus DC (pérdida de capacitancia) y resistencias Shunt.",
    solucion: "Corregir conexión U-V-W, cambiar capacitores principales secos o reparar etapa de sensado de corriente.",
    herramientas: "Multímetro, capacitómetro, osciloscopio"
  },
  {
    codigo: "E6 (Mirage On/Off) / F0",
    marca: "Mirage / Midea",
    etapa: "Potencia",
    titulo: "Sobrecorriente en compresor convencional (On/Off)",
    revision: "1. Mide amperaje de arranque y marcha con pinza amperimétrica. 2. Revisa el capacitor de marcha del compresor (ej. 35 µF / 40 µF) y el relevador de potencia en tarjeta.",
    solucion: "Reemplazar capacitor de marcha desvalorizado, limpiar condensador o cambiar relevador flameado.",
    herramientas: "Pinza amperimétrica, capacitómetro"
  },
  {
    codigo: "C5 / F6",
    marca: "Mirage / Gree",
    etapa: "Alimentación",
    titulo: "Falta de puente jumper o modelo no reconocido en tarjeta",
    revision: "1. Si acabas de cambiar la tarjeta electrónica, revisa si trae un pequeño puente (jumper) de configuración en la placa vieja. 2. Verifica que el conector esté bien insertado.",
    solucion: "Trasladar el jumper de la tarjeta original a la tarjeta nueva o soldar el puente correspondiente.",
    herramientas: "Pinzas de punta, cautín"
  },
  {
    codigo: "CH04 / FL / E8",
    marca: "LG / Midea / Mirage",
    etapa: "Frigorífico",
    titulo: "Nivel alto en charola de condensados o falla de drenaje",
    revision: "1. Revisa que la manguera de desagüe no esté doblada, aplastada o tapada con lama. 2. Verifica la pendiente del evaporador y el interruptor flotador (en equipos con bomba).",
    solucion: "Destapar línea de drenaje, nivelar unidad interior o limpiar bomba de condensados.",
    herramientas: "Nivel de burbuja, manguera o aspiradora de líquidos"
  },
  {
    codigo: "CH53",
    marca: "LG Inverter",
    etapa: "Comunicación",
    titulo: "Error de comunicación en transmisión de datos exterior a interior",
    revision: "1. Apaga el interruptor térmico por 5 minutos para descartar ruido eléctrico. 2. Revisa continuidad del cable de señal (pin 3) y mide voltaje en la fuente de la tarjeta exterior.",
    solucion: "Reemplazar cableado de interconexión dañado o reparar circuito receptor de comunicación en tarjeta.",
    herramientas: "Multímetro digital"
  },
  {
    codigo: "E462 / HC",
    marca: "Samsung / Gree",
    etapa: "Potencia",
    titulo: "Sobrecorriente en etapa PFC o corriente total de entrada",
    revision: "1. Mide el transistor IGBT PFC y el puente rectificador en escala de diodos. 2. Verifica el reactor (bobina grande) y el voltaje de entrada AC bajo carga.",
    solucion: "Reemplazar IGBT PFC en corto o reparar circuito de detección de corriente de entrada.",
    herramientas: "Multímetro, cautín y extractor"
  },
  {
    codigo: "E5 / E3 (Con hielo)",
    marca: "Mirage / Midea / York",
    etapa: "Frigorífico",
    titulo: "Protección por congelamiento en evaporador",
    revision: "1. Revisa si los filtros de aire o la turbina están muy sucios (falta de flujo de aire). 2. Verifica que el sensor de pozo esté bien metido en su funda de cobre y marque los kΩ correctos.",
    solucion: "Realizar lavado de filtros y turbina, o sustituir sensor de serpentín desvalorizado.",
    herramientas: "Multímetro, cepillo, hidrolavadora"
  }
];
