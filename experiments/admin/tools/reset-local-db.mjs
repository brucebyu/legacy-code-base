// Delete the local D1 copy so `npm run db:reset` starts from an empty database.
import { rmSync } from "node:fs";

rmSync(new URL("../.wrangler/state/v3/d1", import.meta.url), { recursive: true, force: true });
console.log("Local D1 removed");
