"use client";

import dynamic from "next/dynamic";

const ScrollScene = dynamic(
  () => import("@/components/effects/scroll-scene").then((mod) => mod.ScrollScene),
  { ssr: false, loading: () => null }
);

export function ScrollSceneLoader() {
  return <ScrollScene />;
}
