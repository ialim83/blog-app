// page.tsx
export const instant = false;
import BlogCard from "@/components/modules/homepage/BlogCard";
// import { Suspense } from "react";
import { blogService } from "@/services/blog.service";
import { BlogPost } from "@/types/blog.type";

export default async function Home() {
  const { data } = await blogService.getBlogPosts();
  console.log(data);
  return (
    <div>
      <h1>Home</h1>
      {data?.data?.map((post: BlogPost) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
