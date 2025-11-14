// Esperamos a que todo el DOM esté cargado para empezar a trabajar
document.addEventListener('DOMContentLoaded', function() {

    // =================================================================
    // 1. GUARDIA DE RUTA (AUTH GUARD)
    // =================================================================
    const userRol = localStorage.getItem('userRol');

    // Si no hay rol en localStorage, significa que no ha iniciado sesión.
    // Lo regresamos al login
    if (!userRol) {
        console.warn('Acceso denegado. Redirigiendo al login.');
        window.location.href = 'index.html';
        return; // Detenemos la ejecución de este script
    }

    // =================================================================
    // 2. CONSTRUCCIÓN DINÁMICA DEL MENÚ
    // =================================================================
    const menuPrincipal = document.getElementById('menu-principal');
    const userRoleName = document.getElementById('user-role-name');

    // Definimos todos los links posibles.
    // El 'data-page' es el archivo que cargará
    const links = {
        agenda: `
            <li class="nav-item">
                <a class="nav-link text-white" data-page="agenda.html">
                    <i class="bi bi-calendar3"></i> Agenda de Citas
                </a>
            </li>`,
        pacientes: `
            <li class="nav-item">
                <a class="nav-link text-white" data-page="pacientes.html">
                    <i class="bi bi-people-fill"></i> Pacientes
                </a>
            </li>`,
        historial: `
            <li class="nav-item">
                <a class="nav-link text-white" data-page="historial.html">
                    <i class="bi bi-clipboard-pulse"></i> Historial Clínico
                </a>
            </li>`,
        inventario: `
            <li class="nav-item">
                <a class="nav-link text-white" data-page="inventario.html">
                    <i class="bi bi-box-seam-fill"></i> Inventario
                </a>
            </li>`,
        facturacion: `
            <li class="nav-item">
                <a class="nav-link text-white" data-page="facturacion.html">
                    <i class="bi bi-receipt-cutoff"></i> Facturación
                </a>
            </li>`,
        reportes: `
            <li class="nav-item">
                <a class="nav-link text-white" data-page="reportes.html">
                    <i class="bi bi-graph-up-arrow"></i> Reportes
                </a>
            </li>`
    };

    // Función para construir el menú según el rol
    function construirMenu(rol) {
        let menuHtml = '';
        
        // Usamos un switch para construir el menú
        switch(rol) {
            case 'recepcionista':
                menuHtml += links.agenda;
                menuHtml += links.pacientes;
                menuHtml += links.facturacion;
                userRoleName.textContent = 'Recepcionista';
                break;
                
            case 'veterinario':
                menuHtml += links.agenda;
                menuHtml += links.pacientes;
                menuHtml += links.historial;
                userRoleName.textContent = 'Veterinario';
                break;
                
            case 'admin':
                menuHtml += links.agenda;
                menuHtml += links.pacientes;
                menuHtml += links.historial;
                menuHtml += links.inventario;
                menuHtml += links.facturacion;
                menuHtml += links.reportes;
                userRoleName.textContent = 'Administrador';
                break;
        }
        
        menuPrincipal.innerHTML = menuHtml;
    }

// assets/js/core/app.js
// ... (todo el código anterior: guardia de ruta, menú, etc.) ...

    // =================================================================
    // 3. SIMULACIÓN DE ROUTER (CARGADOR DE VISTAS)
    // =================================================================
    const contentArea = document.getElementById('content');

    // Función para limpiar scripts de módulos anteriores
    function limpiarScriptsModulos() {
        const scripts = document.querySelectorAll('script[data-module="true"]');
        scripts.forEach(script => script.remove());
    }

    // Función para cargar un script de módulo dinámicamente
    function cargarScriptModulo(scriptName) {
        // scriptName debe ser algo como 'citas.js'
        
        // Primero, limpiamos scripts de módulos anteriores
        limpiarScriptsModulos();

        const script = document.createElement('script');
        script.src = `assets/js/modules/${scriptName}`;
        script.dataset.module = 'true'; // Marcamos este script para poder borrarlo después
        script.defer = true; // Aseguramos que se ejecute después de parsear el DOM
        
        document.body.appendChild(script);
        console.log(`Script de módulo cargado: ${scriptName}`);
    }


    // (LA FUNCIÓN MODIFICADA)
    async function cargarVista(page) {
        // page debe ser algo como 'agenda.html'
        const pageUrl = `pages/${page}`;
        console.log(`Cargando vista: ${pageUrl}`);

        try {
            const response = await fetch(pageUrl);
            
            if (!response.ok) {
                throw new Error(`Error al cargar la página: ${response.status}`);
            }
            
            const html = await response.text();
            contentArea.innerHTML = html;
            
            // --- ¡NUEVA LÓGICA! ---
            // 1. Deducimos el nombre del script a partir del nombre del HTML
            // (agenda.html -> citas.js, pacientes.html -> pacientes.js)
            // NOTA: Si tu HTML se llama 'agenda.html' pero tu JS 'citas.js',
            // necesitamos un mapeo o una lógica más inteligente.
            // Por ahora, asumamos que coinciden (ej. pacientes.html y pacientes.js)
            // O que 'agenda.html' usa 'citas.js'
            
            let scriptName = '';
            
            if (page === 'agenda.html') {
                scriptName = 'citas.js';
            } else {
                // Asumimos que el JS se llama igual que el HTML
                // (ej. pacientes.html -> pacientes.js)
                scriptName = page.replace('.html', '.js');
            }

            // 2. Cargamos el script del módulo correspondiente
            cargarScriptModulo(scriptName);
            
        } catch (error) {
            console.error(error);
            contentArea.innerHTML = `
                <div class="alert alert-danger">
                    <h4>Error al cargar el módulo</h4>
                    <p>No se pudo encontrar el archivo <strong>${page}</strong>.</p>
                </div>`;
        }
    }

    // =================================================================
    // 4. EVENT LISTENERS (Escuchadores de eventos)
    // =================================================================
    
    // Listener para el botón de Cerrar Sesión
    const logoutButton = document.getElementById('logout-button');
    logoutButton.addEventListener('click', (e) => {
        e.preventDefault(); // Prevenimos que el link '#' nos mueva
        console.log('Cerrando sesión...');
        
        // Limpiamos la "sesión"
        localStorage.removeItem('userRol');
        
        // Redirigimos al login
        window.location.href = 'index.html';
    });

    // Listener para los links del menú principal (Usando delegación de eventos)
    menuPrincipal.addEventListener('click', (e) => {
        // e.target es el elemento exacto donde se hizo clic
        // .closest('a') busca el link (<a>) más cercano
        const link = e.target.closest('a');
        
        // Si no se hizo clic en un <a> o si el <a> no tiene 'data-page', no hacemos nada
        if (!link || !link.dataset.page) {
            return;
        }
        
        e.preventDefault(); // Prevenimos la acción por defecto del link
        
        const pageToLoad = link.dataset.page;
        cargarVista(pageToLoad);
    });

    // =================================================================
    // 5. INICIALIZACIÓN
    // =================================================================
    construirMenu(userRol);
    
    // Cargamos una vista por defecto al iniciar
    // (Por ejemplo, la agenda para recepcionista/veterinario, reportes para admin)
    let defaultPage = 'agenda.html';
    if (userRol === 'admin') {
        defaultPage = 'reportes.html';
    }
    cargarVista(defaultPage);

});

// assets/js/modules/historial.js

console.log('Módulo de Historial (placeholder) cargado.');

// (No se necesita lógica aquí por ahora)