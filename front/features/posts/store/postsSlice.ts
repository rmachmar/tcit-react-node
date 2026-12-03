import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createPost, deletePost, getPosts } from "../api/postsApi";
import type { Post, PostInput } from "../types";

export interface PostsState {
  items: Post[];
  filter: string;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: PostsState = {
  items: [],
  filter: "",
  status: "idle",
  error: null,
};

/**
 * Carga la lista completa. El guard `condition` evita llamar al endpoint
 * más de una vez por carga de vista (incluso con StrictMode).
 */
export const fetchPosts = createAsyncThunk("posts/fetchPosts", () => getPosts(), {
  condition: (_, { getState }) =>
    (getState() as { posts: PostsState }).posts.status === "idle",
});

export const addPost = createAsyncThunk("posts/addPost", (input: PostInput) =>
  createPost(input),
);

export const removePost = createAsyncThunk("posts/removePost", (id: number) =>
  deletePost(id),
);

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<string>) {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Error desconocido";
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(removePost.fulfilled, (state, action) => {
        state.items = state.items.filter((post) => post.id !== action.payload.id);
      });
  },
});

export const { setFilter } = postsSlice.actions;
export default postsSlice.reducer;
