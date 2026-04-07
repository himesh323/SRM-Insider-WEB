import { POSTS, getCategories } from "@/lib/posts";

export function usePosts() {
  return {
    posts: POSTS,
    categories: ["All", ...getCategories()] as const,
  };
}

