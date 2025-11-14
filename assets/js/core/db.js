// assets/js/core/db.js

/**
 * SIMULACIÓN DE BASE DE DATOS (LocalStorage)
 * * Creamos funciones 'helper' para no tener que escribir
 * JSON.parse(localStorage.getItem(...)) en todos lados.
 */

// --- Helpers Genéricos ---

/**
 * Obtiene datos de una "tabla" (llave) de localStorage.
 * @param {string} tableName - El nombre de la llave en localStorage (ej. 'citas')
 * @returns {Array} - Un array con los datos, o un array vacío si no existe.
 */
function dbGet(tableName) {
    return JSON.parse(localStorage.getItem(tableName)) || [];
}

/**
 * Guarda un array completo en una "tabla" (llave) de localStorage.
 * @param {string} tableName - El nombre de la llave en localStorage.
 * @param {Array} data - El array de datos a guardar.
 */
function dbSet(tableName, data) {
    localStorage.setItem(tableName, JSON.stringify(data));
}

/**
 * Agrega un nuevo registro a una "tabla" (llave).
 * @param {string} tableName - El nombre de la llave.
 * @param {object} record - El nuevo objeto a agregar.
 */
function dbAdd(tableName, record) {
    const data = dbGet(tableName);
    data.push(record);
    dbSet(tableName, data);
}

// --- Funciones Específicas del Módulo CITAS ---

/**
 * Obtiene todas las citas guardadas.
 * @returns {Array}
 */
function getCitas() {
    return dbGet('citas');
}

/**
 * Guarda una nueva cita.
 * @param {object} cita - El objeto de la cita.
 */
function saveCita(cita) {
    // Simulamos un ID autoincremental
    cita.id = new Date().getTime(); // Usamos timestamp como ID único
    dbAdd('citas', cita);
    console.log('Cita guardada en DB:', cita);
}

// (Aquí agregaremos getPacientes, savePaciente, etc. en el futuro)
// ... (después de la función saveCita) ...

/**
 * Elimina una cita por su ID.
 * @param {number} citaId - El ID (timestamp) de la cita a eliminar.
 */
function deleteCita(citaId) {
    let citas = dbGet('citas');
    
    // Filtramos el array: nos quedamos con todas las citas
    // cuyo ID sea DIFERENTE al que queremos borrar.
    const citasActualizadas = citas.filter(cita => cita.id !== citaId);
    
    // Guardamos el nuevo array (ya sin la cita eliminada)
    dbSet('citas', citasActualizadas);
    console.log(`Cita con ID ${citaId} eliminada.`);
}





// ... (después de deleteCita) ...

/**
 * Obtiene una cita específica por su ID.
 * @param {number} citaId - El ID de la cita a buscar.
 * @returns {object|null} - El objeto de la cita, o null si no se encuentra.
 */
function getCitaById(citaId) {
    const citas = dbGet('citas');
    // Usamos Number() por si el ID viene como string
    return citas.find(cita => cita.id === Number(citaId)) || null;
}

/**
 * Actualiza una cita existente por su ID.
 * @param {number} citaId - El ID de la cita a actualizar.
 * @param {object} updatedCitaData - El objeto con los nuevos datos.
 */
function updateCita(citaId, updatedCitaData) {
    let citas = dbGet('citas');
    
    // Usamos map para crear un nuevo array
    const citasActualizadas = citas.map(cita => {
        // Si el ID coincide, devolvemos el objeto con los datos actualizados
        if (cita.id === Number(citaId)) {
            // Combinamos el ID original con los datos nuevos
            return { ...updatedCitaData, id: Number(citaId) };
        }
        // Si no coincide, devolvemos la cita original
        return cita;
    });

    dbSet('citas', citasActualizadas);
    console.log(`Cita con ID ${citaId} actualizada.`);
}



// --- Funciones Específicas del Módulo PACIENTES ---

function getPacientes() {
    return dbGet('pacientes');
}

function getPacienteById(pacienteId) {
    const pacientes = dbGet('pacientes');
    return pacientes.find(p => p.id === Number(pacienteId)) || null;
}

function savePaciente(paciente) {
    paciente.id = new Date().getTime();
    dbAdd('pacientes', paciente);
    console.log('Paciente guardado en DB:', paciente);
}

function updatePaciente(pacienteId, updatedPacienteData) {
    let pacientes = dbGet('pacientes');
    const pacientesActualizados = pacientes.map(p => {
        if (p.id === Number(pacienteId)) {
            return { ...updatedPacienteData, id: Number(pacienteId) };
        }
        return p;
    });
    dbSet('pacientes', pacientesActualizados);
    console.log(`Paciente con ID ${pacienteId} actualizado.`);
}

function deletePaciente(pacienteId) {
    let pacientes = dbGet('pacientes');
    const pacientesActualizados = pacientes.filter(p => p.id !== Number(pacienteId));
    dbSet('pacientes', pacientesActualizados);
    console.log(`Paciente con ID ${pacienteId} eliminado.`);
}

// ... (después de las funciones de Pacientes) ...

// --- Funciones Específicas del Módulo INVENTARIO ---

function getProductos() {
    return dbGet('productos');
}

function getProductoById(productoId) {
    const productos = dbGet('productos');
    return productos.find(p => p.id === Number(productoId)) || null;
}

function saveProducto(producto) {
    producto.id = new Date().getTime();
    dbAdd('productos', producto);
    console.log('Producto guardado en DB:', producto);
}

function updateProducto(productoId, updatedProductoData) {
    let productos = dbGet('productos');
    const productosActualizados = productos.map(p => {
        if (p.id === Number(productoId)) {
            return { ...updatedProductoData, id: Number(productoId) };
        }
        return p;
    });
    dbSet('productos', productosActualizados);
    console.log(`Producto con ID ${productoId} actualizado.`);
}

function deleteProducto(productoId) {
    let productos = dbGet('productos');
    const productosActualizados = productos.filter(p => p.id !== Number(productoId));
    dbSet('productos', productosActualizados);
    console.log(`Producto con ID ${productoId} eliminado.`);
}


// ... (después de las funciones de Inventario) ...

// --- Funciones Específicas del Módulo FACTURACIÓN ---

function getFacturas() {
    return dbGet('facturas');
}

/**
 * Guarda una nueva factura, marcándola como 'pendiente'.
 * @param {object} factura - Datos de la factura (paciente, concepto, monto).
 */
function saveFactura(factura) {
    factura.id = new Date().getTime();
    factura.estado = 'pendiente'; // Siempre se crea como pendiente
    factura.fecha = new Date().toISOString().split('T')[0]; // Fecha de hoy
    dbAdd('facturas', factura);
    console.log('Factura guardada en DB:', factura);
}

/**
 * Actualiza el estado de una factura (ej. a 'pagado').
 * @param {number} facturaId - El ID de la factura.
 * @param {string} newStatus - El nuevo estado ('pagado' o 'cancelado').
 */
function updateFacturaStatus(facturaId, newStatus) {
    let facturas = dbGet('facturas');
    const facturasActualizadas = facturas.map(f => {
        if (f.id === Number(facturaId)) {
            // Retornamos el objeto factura con el estado actualizado
            return { ...f, estado: newStatus };
        }
        return f;
    });
    dbSet('facturas', facturasActualizadas);
    console.log(`Factura ID ${facturaId} actualizada a ${newStatus}.`);
}