// ==========================================
// 1. IMPORTAR LAS HERRAMIENTAS (El Equipo)
// ==========================================
const express = require("express"); // El Chef: Maneja el servidor
const cors = require("cors"); // El Portero: Deja pasar al navegador
const mysql = require("mysql2"); // El Mensajero: Habla con la Base de Datos
const bcrypt = require("bcrypt"); //agregamos esto para incriptar la contra
// ==========================================
// 2. CONFIGURAR LA APP (El Restaurante)
// ==========================================
const app = express();
app.use(cors()); // Permiso VIP para que Chrome entre
app.use(express.json()); // Traductor: Convierte los datos que llegan a JSON

// ==========================================
// 3. CONEXIÓN A BASE DE DATOS (El Almacén)
// ==========================================
const db = mysql.createConnection({
  host: "localhost", // La base de datos vive en TU compu
  user: "root", // Usuario por defecto de XAMPP/MySQL
  password: "", // <--- ¡OJO! CAMBIA ESTO POR TU CONTRASEÑA REAL
  database: "usuarios", // El nombre de la base de datos que creamos ayer?
  // (Si no le pusiste nombre, revisa cómo se llama tu DB)
});

// Probamos si la conexión funciona
db.connect((err) => {
  if (err) {
    console.error("❌ Error conectando a MySQL:", err);
    return;
  }
  console.log("✅ ¡Conectado a la Base de Datos MySQL!");
});

// ==========================================
// 5. RUTA DE REGISTRO (AHORA SEGURA 🔒)
// ==========================================
// OJO: Agregué la palabra 'async' aquí abajo 👇
// ==========================================
// 6. RUTA DE LOGIN (CON SEGURIDAD BCRYPT 🔒)
// ==========================================
app.post("/login", async (req, res) => {
  // <--- OJO: Tiene que decir 'async'
  const { correo, password } = req.body;

  // 1. Buscamos SOLO por correo (Ya no por contraseña)
  const sql = "SELECT * FROM usuarios WHERE correo = ?";

  db.query(sql, [correo], async (err, result) => {
    // Error técnico
    if (err) {
      console.error("❌ Error:", err);
      res.status(500).send("Error del servidor");
      return;
    }

    // Si no encontró el correo
    if (result.length === 0) {
      console.log("⚠️ Usuario no encontrado");
      res.status(401).send("Correo o contraseña incorrectos");
      return;
    }

    // 2. Si encontró el correo, traemos los datos encriptados
    const usuarioEncontrado = result[0];

    // 3. LA MAGIA: Comparamos la contraseña escrita con el Hash guardado
    const coinciden = await bcrypt.compare(
      password,
      usuarioEncontrado.password_hash
    );

    if (coinciden == true) {
      console.log("✅ Login exitoso:", usuarioEncontrado.nombre);
      res.status(200).json({
        mensaje: "¡Bienvenido!",
        usuario: usuarioEncontrado.nombre,
      });
    } else {
      console.log("⛔ Contraseña incorrecta (El hash no coincide)");
      res.status(401).send("Correo o contraseña incorrectos");
    }
  });
});
// ==========================================
// 6. RUTA DE LOGIN (El Cadenero)
// ==========================================
app.post("/login", (req, res) => {
  const { correo, password } = req.body;

  // CONSULTA SQL:
  // "Búscame todos los usuarios donde el correo sea X Y la contraseña sea Y"
  const sql = "SELECT * FROM usuarios WHERE correo = ? AND password_hash = ?";

  db.query(sql, [correo, password], (err, result) => {
    // 1. Si hay error técnico (se cayó la base de datos, etc.)
    if (err) {
      console.error("❌ Error en el servidor:", err);
      res.status(500).send("Error del servidor");
      return;
    }

    // 2. Si la búsqueda no encontró nada (Array vacío)
    // Significa que correo o contraseña están mal
    if (result.length === 0) {
      console.log("⚠️ Intento fallido para:", correo);
      res.status(401).send("Correo o contraseña incorrectos");
      return;
    }

    // 3. ¡Si encontró algo! (Login exitoso)
    console.log("✅ Usuario logueado:", result[0].nombre);
    res.status(200).json({
      mensaje: "¡Bienvenido!",
      usuario: result[0].nombre, // Le mandamos el nombre para saludarlo
    });
  });
});
// ==========================================
// 4. ENCENDER EL MOTOR (La Puerta)
// ==========================================
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});
