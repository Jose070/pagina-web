// ========================
// BIODENT - citas.js
// Gestión de citas con JavaScript
// ========================

// Arreglo para guardar las citas registradas
let citas = [];

// Referencias a los elementos del formulario
let btnReservar = document.getElementById("btn-reservar");
let btnLimpiar  = document.getElementById("btn-limpiar");
let btnVerCitas = document.getElementById("btn-ver-citas");

// ========================
// FUNCIÓN: Validar campos
// ========================
function validarFormulario() {
    let nombre   = document.getElementById("nombre").value.trim();
    let dni      = document.getElementById("dni").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let servicio = document.getElementById("servicio").value;
    let fecha    = document.getElementById("fecha").value;
    let hora     = document.getElementById("hora").value;

    if (nombre === "") {
        mostrarError("Por favor ingresa tu nombre completo.");
        return false;
    }
    if (dni === "" || dni.length !== 8 || isNaN(dni)) {
        mostrarError("El DNI debe tener exactamente 8 dígitos numéricos.");
        return false;
    }
    if (telefono === "") {
        mostrarError("Por favor ingresa tu número de teléfono.");
        return false;
    }
    if (servicio === "") {
        mostrarError("Por favor selecciona un servicio.");
        return false;
    }
    if (fecha === "") {
        mostrarError("Por favor selecciona una fecha.");
        return false;
    }
    if (hora === "") {
        mostrarError("Por favor selecciona un horario.");
        return false;
    }

    // Verificar que la fecha no sea en el pasado
    let hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    let fechaElegida = new Date(fecha + "T00:00:00");
    if (fechaElegida < hoy) {
        mostrarError("La fecha seleccionada ya pasó. Por favor elige una fecha futura.");
        return false;
    }

    return true;
}

// ========================
// FUNCIÓN: Registrar cita
// ========================
function registrarCita() {
    if (!validarFormulario()) return;

    let nombre   = document.getElementById("nombre").value.trim();
    let dni      = document.getElementById("dni").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let email    = document.getElementById("email").value.trim();
    let servicio = document.getElementById("servicio").value;
    let fecha    = document.getElementById("fecha").value;
    let hora     = document.getElementById("hora").value;
    let mensaje  = document.getElementById("mensaje").value.trim();

    // Formatear fecha legible
    let partesFecha = fecha.split("-");
    let fechaFormateada = partesFecha[2] + "/" + partesFecha[1] + "/" + partesFecha[0];

    // Crear objeto cita
    let nuevaCita = {
        id: citas.length + 1,
        nombre: nombre,
        dni: dni,
        telefono: telefono,
        email: email,
        servicio: servicio,
        fecha: fechaFormateada,
        hora: hora,
        mensaje: mensaje
    };

    citas.push(nuevaCita);

    // Mostrar confirmación
    mostrarConfirmacion(nuevaCita);

    // Actualizar lista de citas
    actualizarListaCitas();

    // Limpiar formulario
    limpiarFormulario();
}

// ========================
// FUNCIÓN: Mostrar confirmación
// ========================
function mostrarConfirmacion(cita) {
    let div = document.getElementById("mensaje-confirmacion");
    let divError = document.getElementById("mensaje-error");

    divError.style.display = "none";

    div.innerHTML =
        "<strong>✅ ¡Cita registrada con éxito!</strong><br>" +
        "Paciente: " + cita.nombre + "<br>" +
        "Servicio: " + cita.servicio + "<br>" +
        "Fecha: " + cita.fecha + " — " + cita.hora + "<br>" +
        "Nos comunicaremos al: " + cita.telefono;

    div.style.display = "block";

    // Ocultar después de 6 segundos
    setTimeout(function() {
        div.style.display = "none";
    }, 6000);
}

// ========================
// FUNCIÓN: Mostrar error
// ========================
function mostrarError(texto) {
    let div = document.getElementById("mensaje-error");
    let divConf = document.getElementById("mensaje-confirmacion");

    divConf.style.display = "none";
    div.innerHTML = "⚠️ " + texto;
    div.style.display = "block";

    setTimeout(function() {
        div.style.display = "none";
    }, 4000);
}

// ========================
// FUNCIÓN: Actualizar lista de citas
// ========================
function actualizarListaCitas() {
    let contenedor = document.getElementById("lista-citas");

    if (citas.length === 0) {
        contenedor.innerHTML = "<p class='sin-citas'>No hay citas registradas aún.</p>";
        return;
    }

    let html = "";
    for (let i = 0; i < citas.length; i++) {
        html +=
            "<div class='cita-item'>" +
            "<strong>" + citas[i].nombre + "</strong><br>" +
            "📋 " + citas[i].servicio + "<br>" +
            "📅 " + citas[i].fecha + " — " + citas[i].hora +
            "</div>";
    }

    contenedor.innerHTML = html;
}

// ========================
// FUNCIÓN: Limpiar formulario
// ========================
function limpiarFormulario() {
    document.getElementById("nombre").value   = "";
    document.getElementById("dni").value      = "";
    document.getElementById("telefono").value = "";
    document.getElementById("email").value    = "";
    document.getElementById("servicio").value = "";
    document.getElementById("fecha").value    = "";
    document.getElementById("hora").value     = "";
    document.getElementById("mensaje").value  = "";
}

// ========================
// FUNCIÓN: Ver todas las citas (alerta resumen)
// ========================
function verTodasLasCitas() {
    if (citas.length === 0) {
        alert("No hay citas registradas aún.");
        return;
    }

    let resumen = "=== CITAS REGISTRADAS ===\n\n";
    for (let i = 0; i < citas.length; i++) {
        resumen += (i + 1) + ". " + citas[i].nombre +
                   "\n   Servicio: " + citas[i].servicio +
                   "\n   Fecha: " + citas[i].fecha + " — " + citas[i].hora +
                   "\n   Tel: " + citas[i].telefono + "\n\n";
    }

    alert(resumen);
}

// ========================
// EVENTOS
// ========================
btnReservar.addEventListener("click", registrarCita);
btnLimpiar.addEventListener("click", limpiarFormulario);
btnVerCitas.addEventListener("click", verTodasLasCitas);

// Validar DNI en tiempo real (solo números)
document.getElementById("dni").addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9]/g, "");
});

// Validar teléfono en tiempo real
document.getElementById("telefono").addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9 ]/g, "");
});

// Establecer fecha mínima como hoy
let hoy = new Date();
let dd   = String(hoy.getDate()).padStart(2, "0");
let mm   = String(hoy.getMonth() + 1).padStart(2, "0");
let yyyy = hoy.getFullYear();
document.getElementById("fecha").setAttribute("min", yyyy + "-" + mm + "-" + dd);
