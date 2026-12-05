web: sh -c "python manage.py migrate --noinput && gunicorn meme_arena.wsgi:application --bind 0.0.0.0:${PORT:-8000} --workers 2"
release: python manage.py collectstatic --noinput
