import { cpSync } from "node:fs";

cpSync(
  "node_modules/@excalidraw/excalidraw/dist/excalidraw-assets",
  "out/excalidraw-assets",
  { recursive: true },
);
