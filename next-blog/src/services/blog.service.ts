import { env } from "@/env";
import { cookies } from "next/headers";

const API_URL = env.API_URL;

// No Dynamic and no {cache: 'force-cache'} : SSG - static page
// {cache: 'force-cache'} : SSR - Dynamic page
// {next: {revalidate: 60}} : ISR - Incremental Static Regeneration = Mix between SSG and SSR.

interface ServiceOptions {
  cache?: RequestCache;
  revalidate?: number;
}
interface GetBlogPostsParams {
  isFeatured?: boolean;
  search?: string;
}

export const blogService = {
  getBlogPosts: async function (
    params?: GetBlogPostsParams,
    options?: ServiceOptions,
  ) {
    try {
      const url = new URL(`${API_URL}/posts/get-all-posts`);

      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            url.searchParams.append(key, value);
          }
        });
      }

      const config: RequestInit = {};

      if (options?.cache) {
        config.cache = options.cache;
      }
      if (options?.revalidate) {
        config.next = { revalidate: options.revalidate };
      }

      const cookieStore = await cookies();

      // 3 ways to fetch data from API
      // 1. const res = await fetch(url.toString(), config);
      // 2. const res = await fetch(url.toString(), {cache: "no-store"});
      const res = await fetch(url.toString(), {
        ...config,
        // next: { revalidate: 10 }, // Revalidate every 60 seconds
        headers: {
          cookie: cookieStore.toString(),
        },
      });

      if (!res.ok) {
        return {
          data: null,
          error: `Failed to fetch blog posts: ${res.status}`,
        };
      }
      const data = await res.json();

      return { data: data, error: null };
    } catch (error) {
      // console.error("Error fetching blog posts:", error);
      return { data: null, error: { message: "Failed to fetch blog posts" } };
    }
    
  },
   getBlogById: async function (id: string) {
    try {
      const cookieStore = await cookies();
      const res = await fetch(`${API_URL}/posts/${id}`,{
        headers: {
          cookie: cookieStore.toString(),
        },
      });

      const data = await res.json();
      // console.log("data", data);

      return { data: data, error: null };
    } catch (err) {
      return { data: null, error: { message: "Something Went Wrong" } };
    }
  },
};
