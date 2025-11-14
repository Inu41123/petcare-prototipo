// assets/js/modules/citas.js

console.log('Módulo de Citas cargado (con CRUD).');

// --- Referencias al DOM ---
const formNuevaCita = document.getElementById('form-nueva-cita');
const listaCitasHoy = document.getElementById('lista-citas-hoy');
const modalElement = document.getElementById('modalNuevaCita');
const modalNuevaCita = new bootstrap.Modal(modalElement);
const campoEditId = document.getElementById('cita-edit-id');

// --- Funciones del Módulo ---

/**
 * Dibuja las citas en la lista.
 */
function renderCitas() {
    const citas = getCitas();
    listaCitasHoy.innerHTML = ''; // Limpiamos la lista

    if (citas.length === 0) {
        listaCitasHoy.innerHTML = '<div class="list-group-item"><p class="text-muted text-center">No hay citas guardadas. ¡Agrega una!</p></div>';
        return;
    }
    
    citas.forEach(cita => {
        const citaId = Number(cita.id);
        const citaElement = `
            <div class="list-group-item">
                <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1">${cita.hora} - "${cita.paciente}" (Dueño: ${cita.dueno})</h5>
                    <div>
                        <button class="btn btn-sm btn-outline-info btn-editar-cita" data-id="${citaId}" title="Editar">
                            <i class="bi bi-pencil-fill"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger btn-eliminar-cita" data-id="${citaId}" title="Eliminar">
                            <i class="bi bi-trash-fill"></i>
                        </button>
                    </div>
                </div>
                <p class="mb-1">Fecha: ${cita.fecha} | Motivo: ${cita.motivo}</p>
                <small class="text-muted">ID Cita: ${citaId}</small>
            </div>
        `;
        listaCitasHoy.innerHTML += citaElement;
    });
}

/**
 * Manejador del evento 'submit' del formulario (Crear o Actualizar).
 */
function handleFormSubmit(e) {
    e.preventDefault(); 
    
    const datosCita = {
        paciente: document.getElementById('cita-paciente').value,
        dueno: document.getElementById('cita-dueno').value,
        fecha: document.getElementById('cita-fecha').value,
        hora: document.getElementById('cita-hora').value,
        motivo: document.getElementById('cita-motivo').value
    };
    
    const idEdicion = campoEditId.value;

    if (idEdicion) {
        // --- Modo ACTUALIZAR ---
        updateCita(idEdicion, datosCita);
        console.log('Cita actualizada');
    } else {
        // --- Modo CREAR ---
        saveCita(datosCita); // saveCita (de db.js) le pondrá el ID
        console.log('Cita creada');
    }

    modalNuevaCita.hide();
    formNuevaCita.reset();
    campoEditId.value = ''; // Limpiamos el ID oculto
    renderCitas();
}

/**
 * Manejador para los clics en la lista de citas (Editar y Eliminar).
 * Usamos delegación de eventos.
 */
function handleCitasListClick(e) {
    const editButton = e.target.closest('.btn-editar-cita');
    const deleteButton = e.target.closest('.btn-eliminar-cita');

    if (editButton) {
        // --- Acción EDITAR ---
        const idParaEditar = editButton.dataset.id;
        const cita = getCitaById(idParaEditar);
        
        if (!cita) {
            alert('Error: No se encontró la cita.');
            return;
        }

        // Llenamos el formulario con los datos de la cita
        document.getElementById('cita-paciente').value = cita.paciente;
        document.getElementById('cita-dueno').value = cita.dueno;
        document.getElementById('cita-fecha').value = cita.fecha;
        document.getElementById('cita-hora').value = cita.hora;
        document.getElementById('cita-motivo').value = cita.motivo;
        
        // ¡Importante! Guardamos el ID en el campo oculto
        campoEditId.value = cita.id;

        // Cambiamos el título del modal
        modalElement.querySelector('.modal-title').textContent = 'Editar Cita';
        
        // Abrimos el modal
        modalNuevaCita.show();

    } else if (deleteButton) {
        // --- Acción ELIMINAR ---
        const idParaEliminar = Number(deleteButton.dataset.id);
        
        if (confirm(`¿Estás seguro de eliminar la cita ID ${idParaEliminar}?`)) {
            deleteCita(idParaEliminar); 
            renderCitas();
        }
    }
}

// --- Event Listeners ---

// 1. Listener para el formulario (Crear o Actualizar)
formNuevaCita.addEventListener('submit', handleFormSubmit);

// 2. Listener para los botones de la lista (Editar y Eliminar)
listaCitasHoy.addEventListener('click', handleCitasListClick);

// 3. Listener para cuando el modal se cierra (limpiamos)
modalElement.addEventListener('hidden.bs.modal', function () {
    // Reseteamos el formulario y el ID oculto
    formNuevaCita.reset();
    campoEditId.value = '';
    // Reseteamos el título del modal
    modalElement.querySelector('.modal-title').textContent = 'Agendar Nueva Cita';
});

// --- Inicialización ---
// Renderizamos las citas al cargar la página
renderCitas();