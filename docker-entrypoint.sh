#!/bin/sh
set -e

mkdir -p "$(dirname "$SQLITE_PATH")" "$MEDIA_ROOT"
python manage.py migrate --noinput

exec "$@"
