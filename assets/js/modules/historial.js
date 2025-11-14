// assets/js/modules/historial.js

console.log('Módulo de Historial (Real) cargado.');

// --- Referencias al DOM ---
const nombrePacienteEl = document.getElementById('historial-nombre-paciente');
const especieEl = document.getElementById('historial-especie');
const duenoEl = document.getElementById('historial-dueno');
const telefonoEl = document.getElementById('historial-telefono');
const listaCitasEl = document.getElementById('historial-lista-citas');

/**
 * Función principal que carga y renderiza el historial.
 */
function cargarHistorial() {
    // 1. Leemos el ID guardado en localStorage
    const pacienteId = localStorage.getItem('selectedPacienteId');

    if (!pacienteId) {
        // Si no hay ID, mostramos un error
        document.querySelector('.container-fluid').innerHTML = `
            <div class="alert alert-danger">
                <h4>Error: No se seleccionó ningún paciente.</h4>
                <p>Por favor, regrese al módulo de <strong>Pacientes</strong> y seleccione "Ver Historial" en uno de ellos.</p>
            </div>
        `;
        return;
    }

    // 2. Obtenemos los datos del paciente desde la "BD"
    const paciente = getPacienteById(pacienteId); // de db.js

    if (!paciente) {
        alert('Error: No se pudo encontrar el paciente con ID ' + pacienteId);
        return;
    }

    // 3. Pintamos los datos del paciente en la tarjeta
    nombrePacienteEl.textContent = paciente.nombre;
    especieEl.textContent = paciente.especie;
    duenoEl.textContent = paciente.dueno;
    telefonoEl.textContent = paciente.telefono;

    // 4. Buscamos las citas de este paciente
    // (Simulación: filtramos por nombre, ya que no guardamos ID de paciente en la cita)
    const todasLasCitas = getCitas(); // de db.js
    const citasDelPaciente = todasLasCitas.filter(cita => 
        cita.paciente.toLowerCase() === paciente.nombre.toLowerCase() &&
        cita.dueno.toLowerCase() === paciente.dueno.toLowerCase()
    );

    // 5. Renderizamos las citas
    listaCitasEl.innerHTML = ''; // Limpiamos la lista
    if (citasDelPaciente.length === 0) {
        listaCitasEl.innerHTML = '<div class="list-group-item"><p class="text-muted text-center">Este paciente no tiene citas registradas.</p></div>';
    } else {
        // Ordenamos por fecha (más nuevas primero, si la fecha es válida)
        citasDelPaciente.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
        
        citasDelPaciente.forEach(cita => {
            const citaElement = `
                <div class="list-group-item">
                    <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1">${cita.motivo}</h5>
                        <small class="text-muted">${cita.fecha} | ${cita.hora}</small>
                    </div>
                    <p class="mb-1"><strong>ID Cita:</strong> ${cita.id}</p>
                </div>
            `;
            listaCitasEl.innerHTML += citaElement;
        });
    }
    
    // 6. (Opcional) Limpiamos el ID de localStorage para evitar que se quede "pegado"
    localStorage.removeItem('selectedPacienteId');
}

// --- Inicialización ---
cargarHistorial();