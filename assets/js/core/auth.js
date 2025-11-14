//LOGICA DEL LOGIN

//LOGICA DEL REGISTRO DE USUARIO

// Esperamos a que todo el contenido del HTML esté cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Verificamos si el usuario YA está logueado
    // Si 'userRol' existe en localStorage, no debería estar en index.html,
    // así que lo mandamos al dashboard.
    if (localStorage.getItem('userRol')) {
        window.location.href = 'dashboard.html';
    }

    // 2. Obtenemos el formulario
    const loginForm = document.getElementById('login-form');

    // 3. Agregamos el evento 'submit' al formulario
    loginForm.addEventListener('submit', function(e) {
        
        // Prevenimos que la página se recargue
        e.preventDefault(); 

        // Obtenemos el valor del <select>
        const rolSeleccionado = document.getElementById('rol').value;

        // 4. Validamos que se haya seleccionado un rol
        if (rolSeleccionado === "") {
            alert('Por favor, selecciona un rol para continuar.');
            return;
        }

        // 5. ¡LA SIMULACIÓN!
        // Guardamos el rol en localStorage. Esta es nuestra "sesión" de usuario.
        localStorage.setItem('userRol', rolSeleccionado);
        
        console.log(`Simulando inicio de sesión. Rol guardado: ${rolSeleccionado}`);

        // 6. Redirigimos al usuario a la página principal de la app
        window.location.href = 'dashboard.html';
    });
});