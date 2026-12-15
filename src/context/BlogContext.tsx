import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import initialPostsData from '../data/data.json';
import type { Post } from '../types';
import { BlogContext } from './useBlog';

const STORAGE_KEY = 'nhatkycode_custom_posts_v1';

function loadCustomPosts(): Post[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Post[];
  } catch {
    return [];
  }
}

export function BlogProvider({ children }: { children: ReactNode }) {
  const [customPosts, setCustomPosts] = useState<Post[]>(() => loadCustomPosts());
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customPosts));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }, [customPosts]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const clearToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const addPost = useCallback((post: Post) => {
    setCustomPosts((prev) => [post, ...prev]);
  }, []);

  const toggleLike = useCallback((id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const posts = useMemo(() => {
    const basePosts = initialPostsData as Post[];
    const combined = [...customPosts, ...basePosts];
    return combined.map((post) =>
      likedIds.includes(post.id) ? { ...post, likes: post.likes + 1 } : post
    );
  }, [customPosts, likedIds]);

  const value = useMemo(
    () => ({
      posts,
      addPost,
      toggleLike,
      likedIds,
      toastMessage,
      showToast,
      clearToast,
    }),
    [posts, addPost, toggleLike, likedIds, toastMessage, showToast, clearToast]
  );

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
}
