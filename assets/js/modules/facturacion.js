// assets/js/modules/facturacion.js

console.log('Módulo de Facturación cargado.');

// --- Referencias al DOM ---
const formNuevaFactura = document.getElementById('form-nueva-factura');
const listaFacturas = document.getElementById('lista-facturas'); // Tbody
const modalElement = document.getElementById('modalNuevaFactura');
const modalNuevaFactura = new bootstrap.Modal(modalElement);

// --- Funciones del Módulo ---

/**
 * Formatea un número como moneda (USD).
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

/**
 * Dibuja las facturas en la tabla.
 */
function renderFacturas() {
    const facturas = getFacturas().sort((a, b) => b.id - a.id); // Ordenar por más nuevas primero
    listaFacturas.innerHTML = ''; 

    if (facturas.length === 0) {
        listaFacturas.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No hay facturas registradas.</td></tr>';
        return;
    }
    
    facturas.forEach(f => {
        const fId = Number(f.id);
        let estadoClass = '';
        let estadoBadge = '';
        let accionesHtml = '';

        // --- LÓGICA DE ESTADO (HU-A07) ---
        switch (f.estado) {
            case 'pagado':
                estadoClass = 'table-success';
                estadoBadge = '<span class="badge bg-success">Pagado</span>';
                accionesHtml = '<button class="btn btn-sm btn-outline-secondary" disabled>Pagado</button>';
                break;
            case 'cancelado':
                estadoClass = 'table-danger';
                estadoBadge = '<span class="badge bg-danger">Cancelado</span>';
                accionesHtml = '<button class="btn btn-sm btn-outline-secondary" disabled>Cancelado</button>';
                break;
            default: // 'pendiente'
                estadoClass = 'table-warning';
                estadoBadge = '<span class="badge bg-warning text-dark">Pendiente</span>';
                // ¡Botón clave para HU-R09!
                accionesHtml = `
                    <button class="btn btn-sm btn-success btn-pagar-factura" data-id="${fId}" title="Registrar Pago">
                        <i class="bi bi-check-lg"></i> Registrar Pago
                    </button>`;
                break;
        }
        
        const facturaRow = `
            <tr class="${estadoClass}">
                <td>${fId}</td>
                <td>${f.fecha}</td>
                <td><strong>${f.paciente}</strong></td>
                <td>${f.concepto}</td>
                <td><strong>${formatCurrency(f.monto)}</strong></td>
                <td>${estadoBadge}</td>
                <td>${accionesHtml}</td>
            </tr>
        `;
        listaFacturas.innerHTML += facturaRow;
    });
}

/**
 * Manejador del evento 'submit' del formulario (Crear).
 */
function handleFormSubmit(e) {
    e.preventDefault(); 
    
    const datosFactura = {
        paciente: document.getElementById('factura-paciente').value,
        concepto: document.getElementById('factura-concepto').value,
        monto: parseFloat(document.getElementById('factura-monto').value)
    };
    
    saveFactura(datosFactura);

    modalNuevaFactura.hide();
    formNuevaFactura.reset();
    renderFacturas();
}

/**
 * Manejador para los clics en la lista (Registrar Pago).
 */
function handleFacturasListClick(e) {
    const payButton = e.target.closest('.btn-pagar-factura');

    if (payButton) {
        // --- Acción REGISTRAR PAGO (HU-R09) ---
        const idParaPagar = Number(payButton.dataset.id);
        
        if (confirm(`¿Confirmas el registro del pago para la factura ID ${idParaPagar}?`)) {
            // Usamos la función de db.js para actualizar el estado
            updateFacturaStatus(idParaPagar, 'pagado'); 
            renderFacturas();
        }
    }
}

// --- Event Listeners ---
formNuevaFactura.addEventListener('submit', handleFormSubmit);
listaFacturas.addEventListener('click', handleFacturasListClick);

modalElement.addEventListener('hidden.bs.modal', function () {
    formNuevaFactura.reset();
});

// --- Inicialización ---
renderFacturas();