import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // Default Cloudflare Workers configuration.
  // To enable R2 incremental cache for ISR pages, configure an R2 bucket in wrangler.jsonc
  // and pass `incrementalCache: r2IncrementalCache` here.
});
