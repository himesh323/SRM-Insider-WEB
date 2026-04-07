export type Category = "Placements" | "Internships" | "Campus Life";

export type Post = {
  id: string;
  title: string;
  description: string;
  category: Category;
  author: string;
  date: string; // ISO date
  content: string;
};

export const POSTS: Post[] = [
  {
    id: "amazon-placement-experience",
    title: "Amazon Placement Experience: What Actually Mattered",
    description:
      "A practical, SRM-specific breakdown: prep plan, OA strategy, interviews, and mistakes.",
    category: "Placements",
    author: "Harsha V.",
    date: "2026-04-01",
    content:
      `This is a realistic long-form writeup formatted for readability.\n\n` +
      `## The shortlist\n` +
      `I optimized for repeatable fundamentals, not “one-off tricks”.\n\n` +
      `## The prep stack\n` +
      `- DSA: 1–2 focused patterns/day\n` +
      `- System basics: HTTP, caching, DB fundamentals\n` +
      `- Resume: impact-first bullets\n\n` +
      `## Interview loop\n` +
      `Communicate trade-offs early. Ask clarifying questions. Confirm constraints.\n\n` +
      `## What I’d do differently\n` +
      `I would practice explaining decisions out loud earlier.`,
  },
  {
    id: "summer-internship-playbook",
    title: "Summer Internship Playbook (On-Campus + Off-Campus)",
    description:
      "Timelines, cold outreach scripts, portfolio checklist, and how to avoid common traps.",
    category: "Internships",
    author: "Nithya S.",
    date: "2026-03-18",
    content:
      `## Timeline\n` +
      `Start early. Your best leverage is consistency.\n\n` +
      `## Portfolio\n` +
      `Show 2–3 projects with clean README + live links + measurable outcomes.\n\n` +
      `## Outreach\n` +
      `Short message. Clear ask. 1 follow-up max.\n\n` +
      `## Interview prep\n` +
      `Balance DSA with fundamentals + one deep project narrative.`,
  },
  {
    id: "campus-life-guide",
    title: "Campus Life Guide: Clubs, Events, and Finding Your People",
    description:
      "A calm, realistic guide to navigating SRM beyond academics—without burning out.",
    category: "Campus Life",
    author: "Rahul K.",
    date: "2026-02-27",
    content:
      `## Clubs\n` +
      `Pick one “skill club” + one “people club”. Depth beats breadth.\n\n` +
      `## Routine\n` +
      `Protect sleep. Keep a simple weekly plan.\n\n` +
      `## Events\n` +
      `Go to a few and commit to follow-ups with people you meet.\n\n` +
      `## The best hack\n` +
      `Do small things consistently: projects, gym, friends, and good food.`,
  },
];

export function getPostById(id: string) {
  return POSTS.find((p) => p.id === id);
}

export function getCategories() {
  const set = new Set(POSTS.map((p) => p.category));
  return Array.from(set);
}

