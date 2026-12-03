import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "@/features/posts/store/postsSlice";

/**
 * Punto de composición: el store global reúne el reducer de cada feature.
 * Se importa el slice directamente (no el barrel de la feature) para no
 * arrastrar componentes de UI al módulo del store.
 */
export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
