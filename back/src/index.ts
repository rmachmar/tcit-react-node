import app from "./app";
import basicConfig from "./configs/basicConfig";
import { initDb } from "./database/db";

// Inicializa la base de datos y arranca el servidor
initDb()
  .then(() => {
    app.listen(basicConfig.port, () => {
      console.log(`Server running on port ${basicConfig.port}`);
    });
  })
  .catch((err) => {
    console.error("No se pudo inicializar la base de datos:", err.message);
    process.exit(1);
  });
