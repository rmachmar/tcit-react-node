import { pool } from "../database/db";
import type { Post } from "../models/post";
import type { Request, Response } from "express";

type ErrorResponse = { error: string };

// Obtener Posts
export const GetPosts = async (
  req: Request,
  res: Response<Post[]>,
): Promise<void> => {
  const { rows } = await pool.query<Post>(
    "SELECT id, name, description FROM posts ORDER BY id DESC",
  );
  res.json(rows);
};

// Crear Post
export const CreatePost = async (
  req: Request,
  res: Response<Post | ErrorResponse>,
): Promise<void> => {
  const name = String(req.body?.name ?? "").trim();
  const description = String(req.body?.description ?? "").trim();

  if (!name || !description) {
    res.status(400).json({ error: "name y description son obligatorios" });
    return;
  }

  const { rows } = await pool.query<Post>(
    "INSERT INTO posts (name, description) VALUES ($1, $2) RETURNING id, name, description",
    [name, description],
  );
  res.status(201).json(rows[0]);
};

// Eliminar Post
export const DeletePost = async (
  req: Request,
  res: Response<Post | ErrorResponse>,
): Promise<void> => {
  const { rows } = await pool.query<Post>(
    "DELETE FROM posts WHERE id = $1 RETURNING id, name, description",
    [req.params.id],
  );

  if (rows.length === 0) {
    res.status(404).json({ error: "post no encontrado" });
    return;
  }
  res.json(rows[0]);
};
