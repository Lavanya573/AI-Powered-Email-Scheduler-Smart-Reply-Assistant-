"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function Home() {
  const { data: session } = useSession();

  if (!session) redirect("/login");

  return <div className="p-10 text-2xl">Dashboard</div>;
}
