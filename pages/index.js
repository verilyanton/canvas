import Head from "next/head";
import dynamic from "next/dynamic";

const Excalidraw = dynamic(
  () => import("@excalidraw/excalidraw").then((module) => module.Excalidraw),
  {
    ssr: false,
    loading: () => <p className="loading">Loading canvas…</p>,
  },
);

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
        <Excalidraw />
      </main>
    </>
  );
}
