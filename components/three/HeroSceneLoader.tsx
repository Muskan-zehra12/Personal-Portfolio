"use client";

import dynamic from "next/dynamic";
import { HeroSceneFallback } from "@/components/three/HeroScene";

const HeroScene = dynamic(() => import("@/components/three/HeroScene").then((module) => module.HeroScene), {
  ssr: false,
  loading: () => <HeroSceneFallback />,
});

export function HeroSceneLoader() {
  return <HeroScene />;
}
