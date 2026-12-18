// OpenNext for Cloudflare (Workers). Every page here is either static or
// rendered per request, so no incremental cache (R2/KV) is configured.
import { defineCloudflareConfig } from '@opennextjs/cloudflare'

export default defineCloudflareConfig()
