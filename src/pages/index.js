import Head from "next/head";
import dynamic from "next/dynamic";
import dataVizLibrary from "../excalidraw-libraries/data-viz.json";
import emojisLibrary from "../excalidraw-libraries/emojis.json";
import ganttLibrary from "../excalidraw-libraries/gantt.json";
import googleIconsLibrary from "../excalidraw-libraries/google-icons.json";
import graphsLibrary from "../excalidraw-libraries/graphs.json";
import hexagonalArchitectureLibrary from "../excalidraw-libraries/hexagonal-architecture.json";
import postItLibrary from "../excalidraw-libraries/post-it.json";
import systemDesignLibrary from "../excalidraw-libraries/system-design.json";
import systemIconsLibrary from "../excalidraw-libraries/system-icons.json";

const Excalidraw = dynamic(
  () => import("@excalidraw/excalidraw").then((module) => module.Excalidraw),
  {
    ssr: false,
    loading: () => <p className="loading">Loading canvas…</p>,
  },
);

const libraries = [
  postItLibrary,
  ganttLibrary,
  emojisLibrary,
  systemIconsLibrary,
  hexagonalArchitectureLibrary,
  graphsLibrary,
  systemDesignLibrary,
  dataVizLibrary,
  googleIconsLibrary,
];

const initialData = {
  libraryItems: libraries.flatMap((lib) => lib.libraryItems ?? lib.library ?? []),
};

export default function Home() {
  return (
    <>
      <Head>
        <title>Canvas</title>
        <meta name="description" content="An Excalidraw canvas" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.EXCALIDRAW_ASSET_PATH = "/";`,
          }}
        />
      </Head>
      <main className="canvas">
        <Excalidraw initialData={initialData} />
      </main>
    </>
  );
}
