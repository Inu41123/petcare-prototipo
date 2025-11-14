// assets/js/modules/reportes.js

console.log('Módulo de Reportes cargado.');

// --- Referencias al DOM ---
const kpiPacientes = document.getElementById('kpi-total-pacientes');
const kpiIngresos = document.getElementById('kpi-total-ingresos');
const kpiPendiente = document.getElementById('kpi-total-pendiente');
const kpiStockBajo = document.getElementById('kpi-total-stock-bajo');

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
 * Calcula y muestra todos los KPIs.
 */
function calcularKPIS() {
    
    // 1. KPI Pacientes (HU-A06)
    const pacientes = getPacientes();
    kpiPacientes.textContent = pacientes.length;

    // 2. KPIs de Facturación (HU-A05)
    const facturas = getFacturas();
    let totalIngresos = 0;
    let totalPendiente = 0;

    facturas.forEach(f => {
        if (f.estado === 'pagado') {
            totalIngresos += f.monto;
        } else if (f.estado === 'pendiente') {
            totalPendiente += f.monto;
        }
    });
    
    kpiIngresos.textContent = formatCurrency(totalIngresos);
    kpiPendiente.textContent = formatCurrency(totalPendiente);

    // 3. KPI de Inventario (HU-A02)
    const productos = getProductos();
    let productosStockBajo = 0;
    
    productos.forEach(p => {
        if (p.stock <= p.stockMinimo) {
            productosStockBajo++;
        }
    });

    kpiStockBajo.textContent = productosStockBajo;
}

// --- Inicialización ---
// Calculamos los KPIs al cargar la página
calcularKPIS();