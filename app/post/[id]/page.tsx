import { notFound } from "next/navigation";
import { getPostById } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = getPostById(id);

  if (!post) notFound();

  return (
    <div className="container py-10">
      <div className="mb-6 flex items-center justify-between">
        <Button asChild variant="secondary" className="glass">
          <Link href="/dashboard">Back</Link>
        </Button>
        <Badge className="glass">{post.category}</Badge>
      </div>

      <article className="glass prose prose-slate max-w-none rounded-3xl p-7 dark:prose-invert md:p-10">
        <h1 className="mb-2 text-balance">{post.title}</h1>
        <p className="mt-0 text-sm text-muted-foreground">
          By <strong>{post.author}</strong> · {new Date(post.date).toLocaleDateString()}
        </p>

        <hr />

        <div className="whitespace-pre-line">{post.content}</div>
      </article>
    </div>
  );
}

