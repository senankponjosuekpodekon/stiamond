import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

export interface BlogPost {
  slug: string;
  lang: "en" | "fr";
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  content: string;
  readingTime: string;
  seoTitle?: string;
  seoDescription?: string;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    const { data, content } = matter(raw);

    const words = content.split(/\s+/).length;
    const readingTime = `${Math.ceil(words / 200)} min read`;

    return {
      slug,
      lang: data.lang === "fr" ? ("fr" as const) : ("en" as const),
      title: data.title || slug,
      date: data.date || new Date().toISOString(),
      excerpt: data.excerpt || "",
      tags: data.tags || [],
      content,
      readingTime,
      seoTitle: data.seoTitle || undefined,
      seoDescription: data.seoDescription || undefined,
    };
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const words = content.split(/\s+/).length;
  const readingTime = `${Math.ceil(words / 200)} min read`;

  return {
    slug,
    lang: data.lang === "fr" ? "fr" : "en",
    title: data.title || slug,
    date: data.date || new Date().toISOString(),
    excerpt: data.excerpt || "",
    tags: data.tags || [],
    content,
    readingTime,
    seoTitle: data.seoTitle || undefined,
    seoDescription: data.seoDescription || undefined,
  };
}
