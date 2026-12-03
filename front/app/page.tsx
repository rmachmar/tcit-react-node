import type { Metadata } from "next";
import { PostsView } from "@/features/posts";

export const metadata: Metadata = {
  title: "Posts",
  description: "Desafío - Gestión de posts",
};

export default function PostsPage() {
  return <PostsView />;
}
