#!/usr/bin/env python3
"""Example deployment outline for AunuTutor (no real credentials).

The production deployment is done with the Cloudflare API. This example
documents the same steps with placeholders so anyone can reproduce it:

1. Create a KV namespace for per-user sync (binding: USERS).
2. Upload the Worker script (src/worker.js + src/page.js) with the
   Durable Object binding RATE_LIMITER (class RateLimiter).
3. Install secrets (never commit their values):
     GATEWAY_API_KEY      - API key for the AI gateway
     SESSION_SECRET       - random string for session cookies (optional)
     GOOGLE_CLIENT_ID     - Google OAuth client id (optional)
     GOOGLE_CLIENT_SECRET - Google OAuth client secret (optional)
4. Enable the workers.dev subdomain, or attach a custom domain.

With Wrangler the equivalent is simply:

    wrangler kv namespace create USERS   # paste the id into wrangler.toml
    wrangler secret put GATEWAY_API_KEY
    wrangler deploy

Fill in your own account values below if you prefer the API route.
"""

ACCOUNT_ID = "<your-cloudflare-account-id>"
ZONE_ID = "<your-zone-id>"          # only needed for a custom domain
SCRIPT_NAME = "aunututor"
HOSTNAME = "tutor.example.com"      # your custom domain, if any
API_BASE = "https://api.cloudflare.com/client/v4"

# Authenticate with a Cloudflare API token from your environment, e.g.:
#   headers = {"Authorization": "Bearer " + os.environ["CF_API_TOKEN"]}
# Endpoints used by the production script:
#   POST /accounts/{ACCOUNT_ID}/storage/kv/namespaces
#   PUT  /accounts/{ACCOUNT_ID}/workers/scripts/{SCRIPT_NAME}
#   PUT  /accounts/{ACCOUNT_ID}/workers/scripts/{SCRIPT_NAME}/secrets
#   POST /accounts/{ACCOUNT_ID}/workers/scripts/{SCRIPT_NAME}/subdomain
#   PUT  /zones/{ZONE_ID}/workers/routes  (custom domain route)
