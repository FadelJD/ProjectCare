import { ConvexReactClient } from "convex/react";

// Initialize Convex client with deployment URL
const CONVEX_URL = import.meta.env.VITE_CONVEX_URL || "https://spotted-lobster-41.convex.cloud";

// Create and export Convex client
export const convex = new ConvexReactClient(CONVEX_URL);

console.log("✅ Convex client initialized:", CONVEX_URL);


