// 1. SELECTORES DOM
const nombre = document.querySelector("#nombre");
const botonEnviar = document.querySelector(".boton");
const contraseña = document.querySelector("#contraseña");
const nuevaContra = document.querySelector("#confirmacionContraseña");
const correo = document.querySelector("#correo");
const formulario = document.querySelector(".formulario");
// Nota: Asegúrate de tener este elemento en tu HTML para mostrar el mensaje
// Si no lo tienes, créalo o usa un alert por ahora.
let mostrarMensaje = document.querySelector(".mostrarMensaje");

// Regex para validar email
const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// 2. EVENTO CLICK (Uno solo, asíncrono)
botonEnviar.addEventListener("click", async (e) => {
  // Prevenimos que el formulario recargue la página (buena práctica)
  e.preventDefault();

  console.log("Intentando registrar a: " + nombre.value);

  // --- VALIDACIONES LOCALES ---

  // A. Validar longitud contraseña
  if (contraseña.value.length < 6) {
    alert("La contraseña debe ser más larga (mínimo 6 caracteres)");
    return; // Cortamos la ejecución aquí
  }

  // B. Validar coincidencias y formato de correo
  if (contraseña.value === nuevaContra.value && regex.test(correo.value)) {
    // --- PREPARAR ENVÍO AL BACKEND ---
    const datosUsuario = {
      nombre: nombre.value,
      correo: correo.value,
      password: contraseña.value,
    };

    try {
      // 1. Enviamos los datos (FETCH)
      const respuesta = await fetch("http://localhost:3000/registrar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datosUsuario),
      });

      // 2. Analizamos la respuesta del servidor
      if (respuesta.ok) {
        // ¡ÉXITO! Ahora sí tocamos el DOM
        alert("¡Registro Exitoso! Te has guardado en la Base de Datos.");

        // Ocultamos el formulario
        formulario.style.display = "none";

        // Mostramos el mensaje (si el elemento existe en HTML)
        if (mostrarMensaje) {
          mostrarMensaje.style.display = "block";
          mostrarMensaje.innerText = "Bienvenido a esta página " + nombre.value;
        }
      } else {
        // Error del servidor (ej: correo repetido)
        alert("Hubo un error al registrarse. ¿Quizás el correo ya existe?");
      }
    } catch (error) {
      console.log("Error de conexión:", error);
      alert("El servidor parece estar apagado. Revisa la terminal de VS Code.");
    }
  } else {
    alert("Contraseña no coincide o email incorrecto");
  }
});
y;
