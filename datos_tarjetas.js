// =========================================================================
// CONEXIÓN CON GOOGLE SHEETS (CSV) Y RESPALDO LOCAL DE TARJETAS D-01 A D-10
// =========================================================================

// Pega aquí el enlace publicado como .csv desde Google Sheets:
const GOOGLE_SHEETS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ26zOdLbgFqIAU02PzoALGpMAcmnwTE1s73eBMF85Ur3f5S4d2e5IKTllSNhJqsKTJOJcKlAaIfaco/pub?output=csv";

// Respaldo integrado por si abres la app por primera vez sin internet:
const TARJETAS_RESPALDO = [
  { codigo: "D-01", titulo: "No enfría o enfría poco", categoria: "Refrigeración", imagen: "./img/d-01.png" },
  { codigo: "D-02", titulo: "Evaporador congelado o gotea agua", categoria: "Agua y Hielo", imagen: "./img/d-02.png" },
  { codigo: "D-03", titulo: "No enciende o se apaga solo", categoria: "Eléctrico", imagen: "./img/d-03.png" },
  { codigo: "D-04", titulo: "Ruidos y vibración", categoria: "Mecánico", imagen: "./img/d-04.png" },
  { codigo: "D-05", titulo: "El compresor no arranca", categoria: "Compresor", imagen: "./img/d-05.png" },
  { codigo: "D-06", titulo: "El compresor arranca y se detiene", categoria: "Compresor", imagen: "./img/d-06.png" },
  { codigo: "D-07", titulo: "El ventilador exterior no gira", categoria: "Ventilación", imagen: "./img/d-07.png" },
  { codigo: "D-08", titulo: "Error de comunicación o módulo Inverter", categoria: "Electrónico", imagen: "./img/d-08.png" },
  { codigo: "D-09", titulo: "No calienta en modo calor", categoria: "Calefacción", imagen: "./img/d-09.png" },
  { codigo: "D-10", titulo: "Mal olor o aire con humedad", categoria: "Mantenimiento", imagen: "./img/d-10.png" }
];
