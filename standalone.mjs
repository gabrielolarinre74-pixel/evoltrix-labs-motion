import { build } from "vite";
import { readFileSync, writeFileSync } from "node:fs";

const bundle = await build({
  build: {
    write: false,
    assetsInlineLimit: 100000,
    chunkSizeWarningLimit: 700,
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
const js = bundle.output.filter((o) => o.type === "chunk");
const asset = (ext) =>
  bundle.output.find((o) => o.fileName.endsWith(ext)).source;
if (js.length !== 1) throw Error("Expected a single JS bundle");
const inline = (name, mime) =>
  "data:" +
  mime +
  ";base64," +
  readFileSync("public/" + name).toString("base64");
const script = js[0].code.replaceAll("</script", "<\\/script");
let html = asset(".html")
  .replace(/<script [^>]*><\/script>/, "")
  .replace(
    /<link rel="stylesheet"[^>]*>/,
    () => "<style>" + asset(".css") + "</style>",
  )
  .replace(
    "</body>",
    () => '<script type="module">' + script + "</script></body>",
  );

for (const name of [
  "ridge.webp",
  "studio.webp",
  "forma.webp",
  "relay.webp",
  "symbol.svg",
]) {
  html = html
    .replaceAll("../" + name, "./" + name)
    .replaceAll("./" + name, () =>
      inline(name, name.endsWith("svg") ? "image/svg+xml" : "image/webp"),
    );
}
const license = ["DM-Sans", "Instrument-Serif"]
  .map((n) => readFileSync("public/" + n + "-LICENSE.txt", "utf8"))
  .join("\n");
writeFileSync(
  "dist/Evoltrix-Motion.html",
  html + "\n<!--\n" + license.replaceAll("--", "- -") + "\n-->",
);
