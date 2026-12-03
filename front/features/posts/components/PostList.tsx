"use client";

import { useAppDispatch, useAppSelector } from "@/shared/store";
import { removePost } from "../store/postsSlice";

const cardClass =
  "flex flex-col gap-2 rounded-lg border border-black/10 bg-white p-4 dark:border-white/15 dark:bg-zinc-950";

export default function PostList() {
  const dispatch = useAppDispatch();
  const { items, filter, status, error } = useAppSelector(
    (state) => state.posts,
  );

  if (status === "loading") return <p className={cardClass}>Cargando...</p>;
  if (status === "failed")
    return (
      <p className={`${cardClass} text-red-600 dark:text-red-400`}>
        Error: {error}
      </p>
    );

  // Filtrado por nombre (no vuelve a llamar al backend).
  const term = filter.trim().toLowerCase();
  const visible = items.filter((post) =>
    post.name.toLowerCase().includes(term),
  );

  return (
    <div className={cardClass}>
      {visible.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No hay posts.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/15">
                <th className="py-2 pr-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  Nombre
                </th>
                <th className="py-2 pr-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  Descripción
                </th>
                <th className="py-2 text-right text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-black/5 last:border-b-0 dark:border-white/10"
                >
                  <td className="py-2 pr-3 align-top">
                    <strong className="text-black dark:text-zinc-50">
                      {post.name}
                    </strong>
                  </td>
                  <td className="py-2 pr-3 align-top text-sm text-zinc-600 dark:text-zinc-400">
                    {post.description}
                  </td>
                  <td className="py-2 text-right align-top">
                    <button
                      className="shrink-0 rounded-md border border-red-500/40 px-3 py-1.5 text-sm text-red-600 transition-colors hover:bg-red-500/10 dark:text-red-400"
                      onClick={() => dispatch(removePost(post.id))}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
