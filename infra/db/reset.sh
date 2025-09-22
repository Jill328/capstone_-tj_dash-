#!/usr/bin/env bash
set -euo pipefail   

DB_NAME="tjdash"

echo "Dropping database $DB_NAME (if it exists)..."
/Library/PostgreSQL/17/bin/psql -U "jillwoods" -d postgres -c "DROP DATABASE IF EXISTS \"$DB_NAME\";"

echo "Creating database $DB_NAME..."
/Library/PostgreSQL/17/bin/createdb -U "jillwoods" -O "jillwoods" "$DB_NAME"

echo "Applying schema..."
/Library/PostgreSQL/17/bin/psql -U "jillwoods"  -d "$DB_NAME" -f infra/db/schema.pgsql

echo "[OK] Database $DB_NAME has been reset."