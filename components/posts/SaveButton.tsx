"use client";

import { Button } from "@/components/ui/button";
import { Bookmark } from "lucide-react";
import { useBookmarks } from "@/hooks/useBookmarks";

export function SaveButton({ postId }: { postId: string }) {
  const { isSaved, toggle } = useBookmarks();
  const saved = isSaved(postId);

  return (
    <Button
      type="button"
      variant={saved ? "default" : "secondary"}
      className={saved ? "" : "glass"}
      onClick={() => toggle(postId)}
      aria-label={saved ? "Unsave post" : "Save post"}
    >
      <Bookmark className="mr-2 h-4 w-4" />
      {saved ? "Saved" : "Save"}
    </Button>
  );
}

