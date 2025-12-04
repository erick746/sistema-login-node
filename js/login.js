const correoInput = document.querySelector("#login-correo");
const passInput = document.querySelector("#login-pass");
const btnLogin = document.querySelector("#btnLogin");

btnLogin.addEventListener("click", async () => {
  const datosUsuario = {
    correo: correoInput.value,
    password: passInput.value,
  };

  try {
    // AQUÍ ESTÁ LA MAGIA: Llamamos a la ruta /login
    const respuesta = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datosUsuario),
    });

    // Si el servidor dice "200 OK" (Encontró al usuario)
    if (respuesta.ok) {
      const data = await respuesta.json(); // Leemos la respuesta (donde viene el nombre)
      alert("¡Bienvenido de nuevo, " + data.usuario + "! 👋");

      // Aquí normalmente redirigiríamos a la página principal
      // window.location.href = "inicio.html";
    } else {
      // Si dice "401 Unauthorized" (No encontró o contraseña mal)
      alert("⚠️ Correo o contraseña incorrectos");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("El servidor no responde.");
  }
  correoInput.value = "";
  passInput.value = "";
});
