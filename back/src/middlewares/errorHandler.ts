import type { ErrorRequestHandler } from "express";

// Maneja errores en las rutas
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
};
