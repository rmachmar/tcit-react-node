"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/shared/store";
import { fetchPosts } from "./store/postsSlice";
import PostForm from "./components/PostForm";
import PostFilter from "./components/PostFilter";
import PostList from "./components/PostList";

export default function PostsView() {
  const dispatch = useAppDispatch();

  // Se ejecuta al montar la vista. El thunk solo llama al endpoint una vez.
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8">
      <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">Posts</h1>
      <PostForm />
      <PostFilter />
      <PostList />
    </div>
  );
}
