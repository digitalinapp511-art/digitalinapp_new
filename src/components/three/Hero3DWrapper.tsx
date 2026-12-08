"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import Hero3DFallback from "./Hero3DFallback";

const Hero3DScene = dynamic(() => import("./Hero3DScene"), {
  ssr: false,
  loading: () => <Hero3DFallback label="Initializing 3D Engine..." />,
});

let cachedWebGLResult: boolean | null = null;

function probeWebGLOnce(): boolean {
  if (cachedWebGLResult !== null) return cachedWebGLResult;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedWebGLResult = Boolean(gl);
    if (gl && "getExtension" in gl) {
      (gl as WebGLRenderingContext)
        .getExtension("WEBGL_lose_context")
        ?.loseContext();
    }
  } catch {
    cachedWebGLResult = false;
  }
  return cachedWebGLResult;
}

function subscribeMedia(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getClientSnapshot(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  return probeWebGLOnce();
}

export default function Hero3DWrapper() {
  const canRender3D = useSyncExternalStore(
    subscribeMedia,
    getClientSnapshot,
    () => true
  );

  if (!canRender3D) {
    return <Hero3DFallback />;
  }

  return <Hero3DScene />;
}
