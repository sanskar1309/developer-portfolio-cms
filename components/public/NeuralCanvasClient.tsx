"use client";

import dynamic from "next/dynamic";

const NeuralCanvas = dynamic(
  () => import("@/components/public/NeuralCanvas").then((m) => m.NeuralCanvas),
  { ssr: false }
);

export function NeuralCanvasClient() {
  return <NeuralCanvas />;
}
