import { env } from "@/env";
import { cookies } from "next/headers";

const AUTH_URL = env.AUTH_URL; // Access the AUTH_URL from the env object

export const userService = {
  getSession: async function () {
    try {
      const cookieStore = await cookies();
      // console.log("cookieStore", cookieStore);

      const res = await fetch(`${AUTH_URL}/get-session`, {
        headers: { Cookie: cookieStore.toString() },
        cache: "no-store",
      });
      const session = await res.json();
      // console.log(session);
      if(session === null) {
        return {data: null, error: {message: "No session found"}};
      }
      return {data: session, error: null};
    } catch (error) {
      console.error("Error in userService:", error);
      return {data: null, error: {message: "Failed to fetch session"}};
    }
  },
};
