import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/posts";
import { SaveButton } from "@/components/posts/SaveButton";

export function PostCard({ post }: { post: Post }) {
  return (
    <Card className="glass p-6 transition will-change-transform hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold leading-snug">{post.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
        </div>
        <Badge variant="secondary">{post.category}</Badge>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {post.author} · {new Date(post.date).toLocaleDateString()}
        </p>

        <div className="flex items-center gap-2">
          <SaveButton postId={post.id} />
          <Button asChild>
            <Link href={`/post/${post.id}`}>Read more</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}

