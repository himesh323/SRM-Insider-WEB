"use client";

import { useMemo, useState } from "react";
import { PostGrid } from "@/components/posts/PostGrid";
import { SearchBar } from "@/components/posts/SearchBar";
import { CategoryFilter } from "@/components/posts/CategoryFilter";
import { usePosts } from "@/hooks/usePosts";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  const { posts, categories } = usePosts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = posts.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q);

      const matchesCategory = category === "All" || p.category === category;
      return matchesQuery && matchesCategory;
    });

    out = out.sort((a, b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return sort === "newest" ? db - da : da - db;
    });

    return out;
  }, [posts, query, category, sort]);

  return (
    <div className="container py-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Search, filter by category, and bookmark posts you want to revisit.
          </p>
        </div>

        <Tabs value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
          <TabsList className="glass">
            <TabsTrigger value="newest">Newest</TabsTrigger>
            <TabsTrigger value="oldest">Oldest</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-12">
        <div className="md:col-span-7">
          <SearchBar value={query} onChange={setQuery} />
        </div>
        <div className="md:col-span-5">
          <CategoryFilter categories={categories} value={category} onChange={setCategory} />
        </div>
      </div>

      <div className="mt-7">
        <PostGrid posts={filtered} />
      </div>
    </div>
  );
}

