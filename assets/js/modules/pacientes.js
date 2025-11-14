// assets/js/modules/pacientes.js

console.log('Módulo de Pacientes cargado (con CRUD).');

// --- Referencias al DOM ---
const formNuevoPaciente = document.getElementById('form-nuevo-paciente');
const listaPacientes = document.getElementById('lista-pacientes'); // Tbody de la tabla
const modalElement = document.getElementById('modalNuevoPaciente');
const modalNuevoPaciente = new bootstrap.Modal(modalElement);
const campoEditId = document.getElementById('paciente-edit-id');

// --- Funciones del Módulo ---

/**
 * Dibuja los pacientes en la tabla.
 */
// --- Funciones del Módulo ---

function renderPacientes() {
    const pacientes = getPacientes();
    listaPacientes.innerHTML = ''; 

    if (pacientes.length === 0) {
        listaPacientes.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No hay pacientes registrados.</td></tr>';
        return;
    }
    
    pacientes.forEach(p => {
        const pId = Number(p.id);
        const pacienteRow = `
            <tr>
                <td><strong>${p.nombre}</strong></td>
                <td>${p.dueno}</td>
                <td>${p.telefono}</td>
                <td>${p.especie}</td>
                <td>${pId}</td>
                
                <td>
                    <button class="btn btn-sm btn-outline-primary btn-ver-historial" data-id="${pId}" title="Ver Historial">
                        <i class="bi bi-clipboard-pulse"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-info btn-editar-paciente" data-id="${pId}" title="Editar">
                        <i class="bi bi-pencil-fill"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger btn-eliminar-paciente" data-id="${pId}" title="Eliminar">
                        <i class="bi bi-trash-fill"></i>
                    </button>
                </td>
            </tr>
        `;
        listaPacientes.innerHTML += pacienteRow;
    });
}

// ... (Función handleFormSubmit ... todo igual) ...
function handleFormSubmit(e) {
    e.preventDefault(); 
    
    const datosPaciente = {
        nombre: document.getElementById('paciente-nombre').value,
        especie: document.getElementById('paciente-especie').value,
        dueno: document.getElementById('paciente-dueno').value,
        telefono: document.getElementById('paciente-telefono').value
    };
    
    const idEdicion = campoEditId.value;

    if (idEdicion) {
        updatePaciente(idEdicion, datosPaciente);
    } else {
        savePaciente(datosPaciente);
    }

    modalNuevoPaciente.hide();
    formNuevoPaciente.reset();
    campoEditId.value = '';
    renderPacientes();
}


// --- ¡FUNCIÓN handlePacientesListClick ACTUALIZADA! ---
function handlePacientesListClick(e) {
    const editButton = e.target.closest('.btn-editar-paciente');
    const deleteButton = e.target.closest('.btn-eliminar-paciente');
    const historialButton = e.target.closest('.btn-ver-historial'); // <-- NUEVO

    if (editButton) {
        // --- Acción EDITAR ---
        // ( ... tu código de editar ... )
        const idParaEditar = editButton.dataset.id;
        const paciente = getPacienteById(idParaEditar);
        
        if (!paciente) {
            alert('Error: No se encontró el paciente.');
            return;
        }

        document.getElementById('paciente-nombre').value = paciente.nombre;
        document.getElementById('paciente-especie').value = paciente.especie;
        document.getElementById('paciente-dueno').value = paciente.dueno;
        document.getElementById('paciente-telefono').value = paciente.telefono;
        
        campoEditId.value = paciente.id;
        modalElement.querySelector('.modal-title').textContent = 'Editar Paciente';
        modalNuevoPaciente.show();

    } else if (deleteButton) {
        // --- Acción ELIMINAR ---
        // ( ... tu código de eliminar ... )
        const idParaEliminar = Number(deleteButton.dataset.id);
        
        if (confirm(`¿Estás seguro de eliminar al paciente ID ${idParaEliminar}?`)) {
            deletePaciente(idParaEliminar); 
            renderPacientes();
        }
        
    } else if (historialButton) {
        // --- ¡NUEVA ACCIÓN! VER HISTORIAL (HU-V01) ---
        const idParaVer = historialButton.dataset.id;
        console.log(`Guardando ID ${idParaVer} para ver historial...`);
        
        // 1. Guardamos el ID en localStorage para que la otra página lo lea
        localStorage.setItem('selectedPacienteId', idParaVer);
        
        // 2. Buscamos el link del menú "Historial Clínico" y le damos clic
        // Esto reutiliza nuestro router en app.js para cargar la vista
        const linkHistorial = document.querySelector('a[data-page="historial.html"]');
        if (linkHistorial) {
            linkHistorial.click();
        } else {
            alert('Error: No se encontró el link al módulo de historial.');
        }
    }
}

// --- Event Listeners ---
// ( ... todo igual ... )
formNuevoPaciente.addEventListener('submit', handleFormSubmit);
listaPacientes.addEventListener('click', handlePacientesListClick);

modalElement.addEventListener('hidden.bs.modal', function () {
    formNuevoPaciente.reset();
    campoEditId.value = '';
    modalElement.querySelector('.modal-title').textContent = 'Registrar Nuevo Paciente';
});

// --- Inicialización ---
renderPacientes();