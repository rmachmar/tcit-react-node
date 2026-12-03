import type { Post, PostInput } from "../types";

const BASE_URL = "/api/posts";

// Obtener Posts
export async function getPosts(): Promise<Post[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("No se pudo obtener la lista de posts");
  return res.json();
}

// Crear Post
export async function createPost(input: PostInput): Promise<Post> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("No se pudo crear el post");
  return res.json();
}

// Eliminar Post
export async function deletePost(id: number): Promise<Post> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("No se pudo eliminar el post");
  return res.json();
}
