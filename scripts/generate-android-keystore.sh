#!/usr/bin/env bash
set -euo pipefail
KEYSTORE_FILE=${1:-urgecare.keystore}
ALIAS=${2:-urgecare}
DAYS=${3:-36500}
echo "Generating keystore: $KEYSTORE_FILE (alias: $ALIAS, validity: $DAYS days)"
keytool -genkey -v -keystore "$KEYSTORE_FILE" -alias "$ALIAS" -keyalg RSA -keysize 2048 -validity "$DAYS"
echo "Done. Keep this file and passwords safe!"
