"use client";

import { useAppDispatch, useAppSelector } from "@/shared/store";
import { setFilter } from "../store/postsSlice";

export default function PostFilter() {
  const dispatch = useAppDispatch();
  const filter = useAppSelector((state) => state.posts.filter);

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-black/10 bg-white p-4 dark:border-white/15 dark:bg-zinc-950">
      <h2 className="text-base font-medium text-black dark:text-zinc-50">
        Filtro
      </h2>
      <input
        className="w-full rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-white/20"
        placeholder="Filtrar por nombre..."
        value={filter}
        onChange={(event) => dispatch(setFilter(event.target.value))}
      />
    </div>
  );
}
