"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function StudyRedirect() {
  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    if (params?.id) {
      router.replace(`/dashboard/notes/${params.id}`);
    } else {
      router.replace("/dashboard");
    }
  }, [params, router]);

  return (
    <div className="water-grid min-h-screen flex items-center justify-center">
      <div className="h-12 w-12 animate-pulse rounded-full bg-aqua-550" />
    </div>
  );
}
