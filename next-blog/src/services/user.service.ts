import { cookies } from "next/headers";

export const userService = {
  getSession: async function () {
    try {
      const cookieStore = await cookies();
      // console.log("cookieStore", cookieStore);

      const res = await fetch("http://localhost:5000/api/auth/get-session", {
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
