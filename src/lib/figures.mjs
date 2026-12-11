// Markdown images become figures you can open full screen
// (a Sätteri hast plugin, see astro.config.mjs).
//
//   ![What the image shows](/path.png "What to look at")
//
// becomes
//
//   <figure>
//     <button commandfor="figure-1" command="show-modal">  the image, as a button
//       <img alt="What the image shows">
//     </button>
//     <figcaption>What to look at</figcaption>
//     <dialog id="figure-1" closedby="any">                 the full-screen view
//       <button commandfor="figure-1" command="close">Close</button>
//       <img> <p>What to look at</p>
//     </dialog>
//   </figure>
//
// The buttons open and close the dialog with HTML invoker commands, so the
// page still ships no JavaScript. Esc and the Close button always close it;
// closedby="any" also closes it on a click outside the image.
//
// The alt text describes the image for people who cannot see it; the title,
// if there is one, becomes the visible caption. Images served from public/
// also get their width and height, so the page keeps its place while they
// load, and they load lazily.
//
// Astro caches rendered Markdown until the .md file changes, so after
// replacing an image with one of a different size, delete node_modules/.astro
// (and restart the dev server) to pick up its new width and height.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const publicDir = fileURLToPath(new URL("../../public/", import.meta.url));

// A PNG stores its width and height at a fixed place in its header.
function pngSize(src) {
  if (!src.startsWith("/") || !src.endsWith(".png")) return {};
  try {
    const header = readFileSync(publicDir + src.slice(1)).subarray(0, 24);
    return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
  } catch {
    return {};
  }
}

const isBlank = (node) => node.type === "text" && !node.value.trim();

const element = (tagName, properties, children = []) => ({
  type: "element",
  tagName,
  properties,
  children,
});

const text = (value) => ({ type: "text", value });

// A factory: Sätteri calls it once per document, so figure ids restart at 1
// on every page.
export const figures = () => {
  let count = 0;

  return {
    name: "figures",
    element: {
      filter: ["p"],
      visit(node, ctx) {
        const content = (node.children ?? []).filter((child) => !isBlank(child));
        const [img] = content;
        if (content.length !== 1 || img.type !== "element" || img.tagName !== "img") return;

        count += 1;
        const id = `figure-${count}`;
        const { title, ...properties } = img.properties ?? {};
        const alt = String(properties.alt ?? "");
        const caption = title ? String(title) : "";
        const image = {
          ...properties,
          ...pngSize(String(properties.src ?? "")),
          loading: "lazy",
          decoding: "async",
        };

        const children = [
          element(
            "button",
            {
              type: "button",
              className: ["figure-open"],
              commandfor: id,
              command: "show-modal",
              ariaLabel: `Enlarge image: ${alt}`,
            },
            [element("img", image)],
          ),
        ];
        if (caption) children.push(element("figcaption", {}, [text(caption)]));
        children.push(
          element("dialog", { id, className: ["figure-dialog"], closedby: "any", ariaLabel: alt }, [
            element(
              "button",
              { type: "button", className: ["figure-close"], commandfor: id, command: "close" },
              [text("Close")],
            ),
            element("img", image),
            ...(caption ? [element("p", {}, [text(caption)])] : []),
          ]),
        );

        ctx.replaceNode(node, element("figure", {}, children));
      },
    },
  };
};
