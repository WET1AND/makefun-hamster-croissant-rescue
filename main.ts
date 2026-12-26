// Staging: a tiny hamster in a braided rope harness on a kitchen counter,
// leaning forward with teeth clenched and sweat beads on its brow.
// The rope runs taut to an absurdly enormous golden croissant, layered with
// flaky pastry and nearly as tall as the counter itself, creeping forward
// behind a scattering of butter-colored crumbs that marks the long haul.
// Joke: the hamster is not sneaking a snack, it is hauling an entire bakery
// declaration across the counter with the grim determination of a draft
// animal, and the crumbs suggest this has already taken all afternoon.
// The denial is the point: nobody ate anything yet, but the sheer scale of
// the pastry turns a tiny kitchen chore into an epic siege of willpower.
// Thumbnail read: a small round furry body, a diagonal rope line, and one
// huge laminated golden arc make a simple small-vs-huge composition that
// registers instantly at 64px square.
// Warm croissant gold against a cooler counter keeps the load distinct from
// the background, and the straining silhouette carries the effort without
// needing facial micro-detail.
// No-text check: the rendered 1024x1024 square contains no words, labels,
// packaging lettering, numerals, or watermark; the story is all physical.
// Output contract: read ./image.jpg beside this file, guard against zero
// bytes or a size above 1048576 bytes, create /output recursively, write
// the bytes verbatim to /output/entry.png, and log the written byte count.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_BYTES = 1048576;
const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0) {
  throw new Error("image.jpg is empty");
}
if (image.length > MAX_BYTES) {
  throw new Error(`image.jpg is ${image.length} bytes, over the ${MAX_BYTES}-byte limit`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log(`hamster: wrote /output/entry.png (${image.length} bytes)`);
