"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { withBasePath } from "@/lib/site";

interface PageHitTrackerProps {
  slug: string;
}

export function PageHitTracker({ slug }: PageHitTrackerProps) {
  const [hits, setHits] = useState<number | null>(null);

  useEffect(() => {
    const trackHit = async () => {
      const countKey = `hits-${slug}`;
      let localHits = 0;
      try {
        localHits = parseInt(localStorage.getItem(countKey) || "0", 10) || 0;
      } catch {}

      try {
        // Increment hit count (shared counter, when a server API exists)
        const response = await fetch(withBasePath("/api/hits"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ slug }),
        });

        if (response.ok) {
          const data = await response.json();
          setHits(data.hits);
          return;
        }
        throw new Error(`hits API responded ${response.status}`);
      } catch (error) {
        // Static-host fallback (e.g. GitHub Pages has no /api/hits):
        // keep a per-browser view count in localStorage.
        localHits += 1;
        try { localStorage.setItem(countKey, String(localHits)); } catch {}
        setHits(localHits);
      }
    };

    trackHit();
  }, [slug]);

  if (hits === null) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300">
      <Eye className="h-4 w-4" />
      <span className="font-medium">{hits.toLocaleString()}</span>
      <span className="text-gray-500 dark:text-gray-400">
        {hits === 1 ? "view" : "views"}
      </span>
    </div>
  );
}
