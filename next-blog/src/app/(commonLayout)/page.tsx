// src/app/(commonLayout)/page.tsx
import { Suspense } from "react";
import { userService } from "@/services/user.service";

async function SessionSection() {
  const { data, error } = await userService.getSession();

  if (error || !data) {
    return <p>You are not logged in.</p>;
  }

  return <p>Welcome, {data.user?.name}</p>;
}

export default function Home() {
  return (
    <main>
      {/* Static shell: prerendered instantly */}
      <h1>Home</h1>

      {/* Dynamic part: streamed in at request time */}
      <Suspense fallback={<p>Loading...</p>}>
        <SessionSection />
      </Suspense>
    </main>
  );
}
