"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CategoryFilter({
  categories,
  value,
  onChange,
}: {
  categories: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList className="glass w-full justify-start overflow-x-auto">
        {categories.map((c) => (
          <TabsTrigger key={c} value={c}>
            {c}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

