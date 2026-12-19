import { env } from "@/env";
import { cookies } from "next/headers";

const API_URL = env.API_URL;
export const blogService = {
  getBlogPosts: async function () {
    try {
      const cookieStore = await cookies();
      const res = await fetch(`${API_URL}/posts/my-posts`, {
        next: { revalidate: 60 }, // Revalidate every 60 seconds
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
      return { data: null, error: { message: "Failed to fetch blog posts" } };
    }
  },
};
