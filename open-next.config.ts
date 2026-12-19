import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // Uses the zero-cost default incremental cache (no R2/KV required initially).
  // To enable persistent ISR across deploys later, configure an R2 bucket cache here.
});
