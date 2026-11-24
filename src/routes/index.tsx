import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";

// The Grangettes site (src/site) is a browser-only app (Lenis smooth scroll, motion,
// confetti, window-driven sections), so it mounts after hydration.
const SiteApp = lazy(() => import("@/site/SiteRoot"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grangettes Switzerland — Swiss Skincare" },
      {
        name: "description",
        content:
          "Fewer products. Better skin. High-performance Swiss skincare: face creams, eye contour gel, cleansing lotion and body milk.",
      },
      { property: "og:title", content: "Grangettes Switzerland — Swiss Skincare" },
      {
        property: "og:description",
        content: "High-performance Swiss skincare crafted with total transparency and zero compromise.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="min-h-screen bg-white" />;
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SiteApp />
    </Suspense>
  );
}
