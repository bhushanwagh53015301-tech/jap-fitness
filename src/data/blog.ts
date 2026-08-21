import fitnessImg from "@/assets/fitness.jpg";
import nutritionImg from "@/assets/nutrition.jpg";
import wellnessImg from "@/assets/wellness.jpg";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Fitness" | "Nutrition" | "Wellness";
  date: string;
  readTime: string;
  image: string;
  body: string[];
};

// Editable placeholder articles. Replace with real JAP content.
export const posts: Post[] = [
  {
    slug: "building-a-simple-training-routine",
    title: "Building a simple training routine you can keep",
    excerpt:
      "A short guide to structuring your week around movement you enjoy and can repeat consistently.",
    category: "Fitness",
    date: "2026-07-14",
    readTime: "4 min read",
    image: fitnessImg,
    body: [
      "Consistency matters more than intensity when you are starting out. Pick a schedule you can repeat for eight weeks without rearranging your life around it.",
      "Choose two or three sessions a week, keep the movements simple, and track how you feel afterwards rather than chasing numbers.",
      "This article is placeholder content and will be replaced with editorial written by the JAP Fitness & Wellness team.",
    ],
  },
  {
    slug: "everyday-nutrition-habits",
    title: "Everyday nutrition habits worth keeping",
    excerpt:
      "Small, repeatable habits around meals, hydration and timing that fit an ordinary week.",
    category: "Nutrition",
    date: "2026-07-02",
    readTime: "5 min read",
    image: nutritionImg,
    body: [
      "Most nutrition progress comes from routine, not from novelty. Regular meals, adequate protein across the day and steady hydration cover the basics.",
      "Plan around the meals you already eat instead of rebuilding your diet from scratch.",
      "This article is placeholder content and will be replaced with editorial written by the JAP Fitness & Wellness team.",
    ],
  },
  {
    slug: "recovery-and-rest",
    title: "Recovery and rest: the quiet half of training",
    excerpt: "Why the hours between sessions shape how your training actually feels.",
    category: "Wellness",
    date: "2026-06-21",
    readTime: "3 min read",
    image: wellnessImg,
    body: [
      "Sleep, walking, and unstructured downtime do a lot of quiet work between training sessions.",
      "Build a wind-down routine you look forward to, and treat rest days as part of the plan rather than a gap in it.",
      "This article is placeholder content and will be replaced with editorial written by the JAP Fitness & Wellness team.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
