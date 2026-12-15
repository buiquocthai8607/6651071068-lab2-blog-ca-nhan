import { createContext, useContext } from 'react';
import type { Post } from '../types';

export interface BlogContextValue {
  posts: Post[];
  addPost: (post: Post) => void;
  toggleLike: (id: string) => void;
  likedIds: string[];
  toastMessage: string | null;
  showToast: (message: string) => void;
  clearToast: () => void;
}

export const BlogContext = createContext<BlogContextValue | undefined>(undefined);

export function useBlog(): BlogContextValue {
  const ctx = useContext(BlogContext);
  if (!ctx) {
    throw new Error('useBlog phải được sử dụng bên trong BlogProvider');
  }
  return ctx;
}
