// assets/js/modules/inventario.js

console.log('Módulo de Inventario cargado (con CRUD).');

// --- Referencias al DOM ---
const formNuevoProducto = document.getElementById('form-nuevo-producto');
const listaInventario = document.getElementById('lista-inventario'); // Tbody
const modalElement = document.getElementById('modalNuevoProducto');
const modalNuevoProducto = new bootstrap.Modal(modalElement);
const campoEditId = document.getElementById('producto-edit-id');

// --- Funciones del Módulo ---

/**
 * Dibuja los productos en la tabla.
 */
function renderInventario() {
    const productos = getProductos();
    listaInventario.innerHTML = ''; // Limpiamos la tabla

    if (productos.length === 0) {
        listaInventario.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No hay productos en el inventario.</td></tr>';
        return;
    }
    
    productos.forEach(p => {
        const pId = Number(p.id);
        const stock = Number(p.stock);
        const stockMinimo = Number(p.stockMinimo);
        
        // --- ¡LÓGICA DE ALERTA! (HU-A02) ---
        // Aplicamos una clase de Bootstrap si el stock es bajo
        let filaClass = '';
        let stockText = stock;
        
        if (stock === 0) {
            filaClass = 'table-danger'; // Stock agotado
            stockText = `<strong>${stock} (Agotado)</strong>`;
        } else if (stock <= stockMinimo) {
            filaClass = 'table-warning'; // Stock bajo
            stockText = `<strong>${stock} (¡Stock bajo!)</strong>`;
        }
        
        const productoRow = `
            <tr class="${filaClass}">
                <td><strong>${p.nombre}</strong></td>
                <td>${stockText}</td>
                <td>${stockMinimo}</td>
                <td>${p.proveedor}</td>
                <td>${pId}</td>
                <td>
                    <button class="btn btn-sm btn-outline-info btn-editar-producto" data-id="${pId}" title="Editar">
                        <i class="bi bi-pencil-fill"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger btn-eliminar-producto" data-id="${pId}" title="Eliminar">
                        <i class="bi bi-trash-fill"></i>
                    </button>
                </td>
            </tr>
        `;
        listaInventario.innerHTML += productoRow;
    });
}

/**
 * Manejador del evento 'submit' del formulario (Crear o Actualizar).
 */
function handleFormSubmit(e) {
    e.preventDefault(); 
    
    const datosProducto = {
        nombre: document.getElementById('producto-nombre').value,
        proveedor: document.getElementById('producto-proveedor').value,
        stock: Number(document.getElementById('producto-stock').value),
        stockMinimo: Number(document.getElementById('producto-stock-minimo').value)
    };
    
    const idEdicion = campoEditId.value;

    if (idEdicion) {
        // --- Modo ACTUALIZAR ---
        updateProducto(idEdicion, datosProducto);
    } else {
        // --- Modo CREAR ---
        saveProducto(datosProducto);
    }

    modalNuevoProducto.hide();
    formNuevoProducto.reset();
    campoEditId.value = '';
    renderInventario();
}

/**
 * Manejador para los clics en la lista de productos (Editar y Eliminar).
 */
function handleInventarioListClick(e) {
    const editButton = e.target.closest('.btn-editar-producto');
    const deleteButton = e.target.closest('.btn-eliminar-producto');

    if (editButton) {
        // --- Acción EDITAR ---
        const idParaEditar = editButton.dataset.id;
        const producto = getProductoById(idParaEditar);
        
        if (!producto) {
            alert('Error: No se encontró el producto.');
            return;
        }

        // Llenamos el formulario
        document.getElementById('producto-nombre').value = producto.nombre;
        document.getElementById('producto-proveedor').value = producto.proveedor;
        document.getElementById('producto-stock').value = producto.stock;
        document.getElementById('producto-stock-minimo').value = producto.stockMinimo;
        
        campoEditId.value = producto.id;
        modalElement.querySelector('.modal-title').textContent = 'Editar Producto';
        modalNuevoProducto.show();

    } else if (deleteButton) {
        // --- Acción ELIMINAR ---
        const idParaEliminar = Number(deleteButton.dataset.id);
        
        if (confirm(`¿Estás seguro de eliminar el producto ID ${idParaEliminar}?`)) {
            deleteProducto(idParaEliminar); 
            renderInventario();
        }
    }
}

// --- Event Listeners ---
formNuevoProducto.addEventListener('submit', handleFormSubmit);
listaInventario.addEventListener('click', handleInventarioListClick);

modalElement.addEventListener('hidden.bs.modal', function () {
    formNuevoProducto.reset();
    campoEditId.value = '';
    modalElement.querySelector('.modal-title').textContent = 'Registrar Nuevo Producto';
});

// --- Inicialización ---
renderInventario();