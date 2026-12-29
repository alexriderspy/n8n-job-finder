#!/bin/bash
# Start n8n on this laptop, then open http://localhost:5678
cd "$(dirname "$0")"
export N8N_USER_FOLDER="$PWD/.n8n"          # keep everything inside this folder
export N8N_DIAGNOSTICS_ENABLED=false        # send no usage data
export N8N_VERSION_NOTIFICATIONS_ENABLED=false N8N_TEMPLATES_ENABLED=false N8N_PERSONALIZATION_ENABLED=false
export N8N_LISTEN_ADDRESS=127.0.0.1 GENERIC_TIMEZONE=America/New_York
exec npx n8n "$@"
