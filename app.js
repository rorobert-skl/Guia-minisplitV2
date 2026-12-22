// VARIABLES GLOBALES DE FILTRO
let catVideoActual = "Todos";
let etapaCodigoActual = "Todas";

// 1. NAVEGACIÓN ENTRE PESTAÑAS
function cambiarPestana(nombrePestana, boton) {
  document.querySelectorAll(".tab-content").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

  document.getElementById("tab-" + nombrePestana).classList.add("active");
  boton.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 2. LÓGICA DE VIDEOS DE YOUTUBE
function obtenerIdYouTube(url) {
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

function seleccionarCatVideo(categoria, boton) {
  catVideoActual = categoria;
  document.querySelectorAll("#filtros-videos .chip").forEach(c => c.classList.remove("active"));
  boton.classList.add("active");
  filtrarVideos();
}

function filtrarVideos() {
  const texto = document.getElementById("buscador-videos").value.toLowerCase();
  const contenedor = document.getElementById("lista-videos");
  contenedor.innerHTML = "";

  const filtrados = VIDEOS_DATA.filter(v => {
    const coincideCat = catVideoActual === "Todos" || v.categoria === catVideoActual;
    const coincideTexto = v.titulo.toLowerCase().includes(texto) || v.descripcion.toLowerCase().includes(texto);
    return coincideCat && coincideTexto;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<div class="card"><p>No se encontraron videos con ese filtro.</p></div>`;
    return;
  }

    filtrados.forEach(video => {
    const videoId = obtenerIdYouTube(video.url);
    const ytHost = "img.youtube" + ".com/vi/";
    const thumbUrl = videoId
      ? "https://" + ytHost + videoId + "/hqdefault.jpg"
      : "./icono.png";
    
    // Asegura que el link siempre tenga https:// al inicio
    const urlSegura = video.url.startsWith("http") ? video.url : "https://" + video.url;

    contenedor.innerHTML += `
      <article class="video-card">
        <div class="video-thumb-wrapper">
          <img src="${thumbUrl}" alt="${video.titulo}" loading="lazy">
          <span class="video-badge">${video.categoria}</span>
        </div>
        <div class="video-info">
          <h3>${video.titulo}</h3>
          <p>${video.descripcion}</p>
          <a href="${urlSegura}" target="_blank" rel="noopener noreferrer" class="btn-youtube">
            ▶ Ver en YouTube
          </a>
        </div>
      </article>
    `;
  });

}

// 3. CALCULADORA DE SENSORES NTC (Ecuación Beta estándar 3950K)
function calcularNTC() {
  const r25 = parseFloat(document.getElementById("ntc-nominal").value);
  const tempC = parseFloat(document.getElementById("ntc-temp").value);
  const resDiv = document.getElementById("resultado-ntc");

  if (isNaN(tempC)) {
    resDiv.innerHTML = "Ingresa una temperatura válida.";
    return;
  }

  const beta = 3950;
  const t25 = 298.15; // 25°C en Kelvin
  const tK = tempC + 273.15;
  const resistencia = r25 * Math.exp(beta * ((1 / tK) - (1 / t25)));

  const min = (resistencia * 0.95).toFixed(2);
  const max = (resistencia * 1.05).toFixed(2);

  resDiv.innerHTML = `
    <strong>Resistencia esperada:</strong> ${resistencia.toFixed(2)} kΩ<br>
    <strong>Rango aceptable (±5%):</strong> ${min} kΩ – ${max} kΩ
  `;
}

// 4. CALCULADORA FRIGORÍFICA (SH y SC)
function calcularFrigo() {
  const tipo = document.getElementById("frigo-tipo").value;
  const tSat = parseFloat(document.getElementById("frigo-sat").value);
  const tTub = parseFloat(document.getElementById("frigo-tub").value);
  const resDiv = document.getElementById("resultado-frigo");

  if (isNaN(tSat) || isNaN(tTub)) {
    resDiv.innerHTML = "Ingresa ambas temperaturas.";
    return;
  }

    if (tipo === "SH") {
    const shNum = tTub - tSat;
    const sh = shNum.toFixed(1);
    let estado = "✅ Rango óptimo (5 °C a 8 °C). Carga correcta.";
    if (shNum > 10) estado = "⚠️ SH Alto (> 10 °C): Posible falta de gas u obstrucción.";
    else if (shNum < 3) estado = "⚠️ SH Bajo (< 3 °C): Exceso de gas o evaporador sucio/sin flujo.";

    resDiv.innerHTML = `<strong>Sobrecalentamiento (SH):</strong> ${sh} °C<br>${estado}`;
  }
 else {
    const sc = (tSat - tTub).toFixed(1);
    let estado = "✅ Rango óptimo (4 °C a 7 °C).";
    if (sc > 9) estado = "⚠️ SC Alto (> 9 °C): Sobrecarga de gas u obstrucción en línea líquida.";
    else if (sc < 3) estado = "⚠️ SC Bajo (< 3 °C): Falta de refrigerante.";

    resDiv.innerHTML = `<strong>Subenfriamiento (SC):</strong> ${sc} °C<br>${estado}`;
  }
}

// 5. CALCULADORA DE AMPERAJE ESTIMADO
function calcularAmperaje() {
  const btu = parseInt(document.getElementById("amp-btu").value);
  const volt = parseInt(document.getElementById("amp-volt").value);
  const medido = parseFloat(document.getElementById("amp-medido").value);
  const resDiv = document.getElementById("resultado-amp");

  // Consumo nominal aproximado en Watts según BTU
  const wattsMap = { 12000: 1150, 18000: 1750, 24000: 2350 };
  const nominalAmp = (wattsMap[btu] / volt).toFixed(1);
  const maxAmp = (nominalAmp * 1.15).toFixed(1);

  let diagnostico = "✅ Consumo dentro de rango normal.";
  if (!isNaN(medido)) {
    if (medido > maxAmp) diagnostico = "⚠️ Amperaje elevado: Revisa condensador sucio, capacitor débil o exceso de gas.";
    else if (medido < nominalAmp * 0.6) diagnostico = "ℹ️ Amperaje bajo: Equipo Inverter modulando baja frecuencia o falta de gas.";
  }

  resDiv.innerHTML = `
    <strong>Amperaje nominal aprox.:</strong> ${nominalAmp} A (Máx: ${maxAmp} A)<br>
    ${diagnostico}
  `;
}

// 6. CÓDIGOS DE FALLA
function seleccionarEtapaCodigo(etapa, boton) {
  etapaCodigoActual = etapa;
  document.querySelectorAll("#filtros-codigos .chip").forEach(c => c.classList.remove("active"));
  boton.classList.add("active");
  filtrarCodigos();
}

function filtrarCodigos() {
  const texto = document.getElementById("buscador-codigos").value.toLowerCase();
  const contenedor = document.getElementById("lista-codigos");
  contenedor.innerHTML = "";

  const filtrados = CODIGOS_DATA.filter(c => {
    const coincideEtapa = etapaCodigoActual === "Todas" || c.etapa === etapaCodigoActual;
    const coincideTexto = 
      c.codigo.toLowerCase().includes(texto) ||
      c.titulo.toLowerCase().includes(texto) ||
      c.revision.toLowerCase().includes(texto) ||
      c.solucion.toLowerCase().includes(texto);
    return coincideEtapa && coincideTexto;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<div class="card"><p>No se encontraron códigos con ese criterio.</p></div>`;
    return;
  }

  filtrados.forEach(item => {
    contenedor.innerHTML += `
      <div class="codigo-card">
        <div class="codigo-header">
          <span class="codigo-badge">${item.codigo}</span>
          <span class="etapa-tag">${item.etapa}</span>
        </div>
        <h3>${item.titulo}</h3>
        <div class="codigo-section"><strong>Paso a paso:</strong> ${item.revision}</div>
        <div class="codigo-section"><strong>Solución:</strong> ${item.solucion}</div>
        <div class="codigo-section"><strong>Herramientas:</strong> ${item.herramientas}</div>
      </div>
    `;
  });
}

// INICIALIZAR TODO AL CARGAR LA PÁGINA
window.addEventListener("DOMContentLoaded", () => {
  filtrarVideos();
  calcularNTC();
  calcularFrigo();
  calcularAmperaje();
  filtrarCodigos();

  // Detectar estado de conexión a internet
  const avisoOffline = document.getElementById("aviso-offline");
  function actualizarEstadoRed() {
    avisoOffline.style.display = navigator.onLine ? "none" : "block";
  }
  window.addEventListener("online", actualizarEstadoRed);
  window.addEventListener("offline", actualizarEstadoRed);
  actualizarEstadoRed();

  // Registrar Service Worker para modo offline
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(err => console.log("SW error:", err));
  }
});
