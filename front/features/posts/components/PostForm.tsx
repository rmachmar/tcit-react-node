"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useAppDispatch } from "@/shared/store";
import { addPost } from "../store/postsSlice";

const cardClass =
  "flex flex-col gap-2 rounded-lg border border-black/10 bg-white p-4 dark:border-white/15 dark:bg-zinc-950";
const inputClass =
  "w-full rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-white/20";
const buttonClass =
  "self-start rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700";

export default function PostForm() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !description.trim()) return;

    dispatch(addPost({ name: name.trim(), description: description.trim() }));
    setName("");
    setDescription("");
  }

  return (
    <form className={cardClass} onSubmit={handleSubmit}>
      <h2 className="text-base font-medium text-black dark:text-zinc-50">
        Nuevo post
      </h2>
      <input
        className={inputClass}
        placeholder="Nombre"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <textarea
        className={inputClass}
        placeholder="Descripción"
        rows={3}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button className={buttonClass} type="submit">
        Agregar
      </button>
    </form>
  );
}
