"use client";

import type { Post } from "@/lib/posts";
import { PostCard } from "@/components/posts/PostCard";
import { MotionDiv } from "@/components/motion/Motion";

export function PostGrid({ posts }: { posts: Post[] }) {
  if (!posts.length) {
    return (
      <div className="glass rounded-3xl p-10 text-center">
        <p className="text-sm text-muted-foreground">No results. Try a different search/filter.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {posts.map((post, idx) => (
        <MotionDiv
          key={post.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: idx * 0.04 }}
        >
          <PostCard post={post} />
        </MotionDiv>
      ))}
    </div>
  );
}

