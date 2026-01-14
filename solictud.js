let paqueteSeleccionado = "";

// Compatibilidad de géneros
const compatibilidad = {
  "Reguetón viejo": ["Reguetón romántico", "Bachata", "Pop latino"],
  "Reguetón romántico": ["Reguetón viejo", "Bachata"],
  "Bachata": ["Salsa", "Merengue"],
  "Salsa": ["Bachata", "Merengue"],
  "K-Pop": ["Pop latino", "Electrónica"],
  "Corridos tumbados": ["Corridos bélicos"],
  "Hip hop": ["Rap", "Trap"]
};

// Canciones top por género
const cancionesTop = {
  "Reguetón viejo": "Gasolina – Daddy Yankee",
  "Reguetón romántico": "Propuesta indecente – Romeo Santos",
  "Reguetón nuevo": "Tití me preguntó – Bad Bunny",
  "Bachata": "Obsesión – Aventura",
  "Salsa": "Vivir mi vida – Marc Anthony",
  "K-Pop": "Golden – HUNTRIX",
  "Rock español": "Lamento boliviano – Enanitos Verdes",
  "Corridos tumbados": "PRC – Peso Pluma",
  "Hip hop": "Lose Yourself – Eminem",
  "Electrónica": "Titanium – David Guetta"
};

// Seleccionar todos los géneros automáticamente al cargar
window.addEventListener('DOMContentLoaded', () => {
  const checkboxes = document.querySelectorAll('.generos input[type="checkbox"]');
  checkboxes.forEach(cb => cb.checked = true);
});

// Selección de paquete
function selectPackage(el) {
  document.querySelectorAll(".package").forEach(p => p.classList.remove("selected"));
  el.classList.add("selected");
  paqueteSeleccionado = el.dataset.paquete;
}

// Generar solicitud
function generarSolicitud() {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value.trim();
  const dificultad = document.getElementById("dificultad").value;
  const evento = document.getElementById("evento").value;
  const fecha = document.getElementById("fecha").value.trim();
  const contacto = document.getElementById("contacto").value.trim();

  // Validar campos obligatorios
  if (!nombre || !edad || !evento || !fecha || !contacto || !paqueteSeleccionado) {
    alert("⚠️ Por favor completa todos los campos y selecciona un paquete.");
    return;
  }

  let generos = [...document.querySelectorAll(".generos input:checked")].map(g => g.value);

  // Validar cantidad de géneros
  if (generos.length > 5) {
    document.getElementById("mensajeGenero").innerText =
      "❌ Máximo 5 géneros. Menos es más 💃";
    return;
  } else {
    document.getElementById("mensajeGenero").innerText = "";
  }

  // Validar compatibilidad de géneros
  for (let g of generos) {
    if (compatibilidad[g]) {
      for (let otro of generos) {
        if (g !== otro && !compatibilidad[g].includes(otro)) {
          document.getElementById("mensajeGenero").innerHTML =
            "⚠️ Esta combinación no fluye bien 💭<br>💡 Prueba géneros compatibles.";
          return;
        }
      }
    }
  }

  // Determinar si la solicitud es aceptada según paquete y dificultad
  let aceptado =
    paqueteSeleccionado === "Premium" ||
    (paqueteSeleccionado === "Normal" && dificultad !== "Difícil") ||
    (paqueteSeleccionado === "Básico" && dificultad === "Fácil");

  // Generar lista de canciones sugeridas
  let canciones = generos.map(g => cancionesTop[g] || "—").join("<br>");

  // Mostrar tarjeta de solicitud
  document.getElementById("resultado").innerHTML = `
    <div class="tarjeta">
      <h2>🪪 Tarjeta de solicitud</h2>
      <p><strong>${nombre}</strong></p>
      <p>Edad: ${edad}</p>
      <p>Evento: ${evento}</p>
      <p>Fecha: ${fecha}</p>
      <p>Contacto: ${contacto}</p>
      <p>Dificultad: ${dificultad}</p>
      <p>Paquete: ${paqueteSeleccionado}</p>
      <p>Géneros:<br>${generos.join(", ")}</p>
      <p>Canciones sugeridas:<br>${canciones}</p>
      <button style="background:${aceptado ? '#0a4' : '#a00'}">
        ${aceptado ? '✅ ACEPTADO' : '❌ NO ACEPTADO'}
      </button>
    </div>
  `;

  // Mostrar tarjeta del coreógrafo si la solicitud es aceptada
  if (aceptado) {
    document.getElementById("tarjeta-coreografo").classList.remove("hidden");

    // Preparar mensaje para WhatsApp
    let mensaje = `Hola 👋 soy ${nombre}
Edad: ${edad}
Evento: ${evento}
Fecha: ${fecha}
Dificultad: ${dificultad}
Paquete: ${paqueteSeleccionado}
Géneros: ${generos.join(", ")}`;

    document.getElementById("whatsapp").href =
      "https://wa.me/527295317501?text=" + encodeURIComponent(mensaje);
  }
}
