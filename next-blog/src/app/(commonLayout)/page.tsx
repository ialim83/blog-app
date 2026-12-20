// page.tsx
export const instant = false;
import BlogCard from "@/components/modules/homepage/BlogCard";
// import { Suspense } from "react";
import { blogService } from "@/services/blog.service";
import { BlogPost } from "@/types/blog.type";

export default async function Home() {
  const { data } = await blogService.getBlogPosts(
    {
      isFeatured: false,
      search: "",
    },
    {
      // cache: 'force-cache',
      cache: "no-store",
      // revalidate: 10 // Revalidate every 60 seconds);
    },
  );
  // console.log(data);
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mx-auto px-4 py-8 max-w-7xl">
      {data?.data?.map((post: BlogPost) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
