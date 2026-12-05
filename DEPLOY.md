# Розгортання на Knowstack (гілка `knowstack-prod`, домен knowstack.space)

## Змінні середовища

Див. [.env.example](.env.example). Мінімум:

| Змінна | Значення |
| --- | --- |
| `DJANGO_DEBUG` | `0` |
| `DJANGO_SECRET_KEY` | довгий випадковий рядок |
| `DJANGO_ALLOWED_HOSTS` | `meme.knowstack.space` (кілька - через кому) |
| `DJANGO_CSRF_TRUSTED_ORIGINS` | `https://meme.knowstack.space` |
| `SQLITE_PATH` | `/data/db.sqlite3` |
| `MEDIA_ROOT` | `/data/media` |

Згенерувати ключ:

```bash
python -c "from django.core.management.utils import get_random_secret_key as g; print(g())"
```

## Docker Compose (для спільного сервера)

```bash
cp .env.example .env   # заповнити значення
docker compose up -d --build
```

Контейнер слухає `127.0.0.1:18427` (змінюється через `HOST_PORT`). Наявний reverse proxy має проксіювати домен на цей порт і передавати `X-Forwarded-Proto: https`.

## Docker

```bash
docker build -t meme-arena .
docker run -p 8000:8000 --env-file .env -v meme_data:/data meme-arena
```

При старті контейнера автоматично виконується `migrate`. Статика збирається під час `docker build` і віддається через WhiteNoise.

**Важливо:** змонтуйте постійний том на `/data` — там лежать SQLite-база та завантажені мемі. Без тому дані зникнуть після перезапуску.

## Без Docker (Procfile)

Збірка: `pip install -r requirements.txt`. Старт — команда з [Procfile](Procfile) (gunicorn, порт із `$PORT`).

## Перший адмін

```bash
python manage.py createsuperuser
```

## Обмеження

SQLite і медіафайли на локальному диску підходять лише для одного інстанса. Для масштабування на кілька реплік потрібні PostgreSQL та об'єктне сховище.

## Nginx на сервері (knowstack.space)

1. Перевірити, що порт вільний: `ss -tlnp | grep 18427` (порожньо = вільний). Якщо зайнятий — змінити `HOST_PORT` у `.env` і в nginx-конфігу.
2. DNS: A-запис `meme.knowstack.space` на IP сервера.
3. Скопіювати [deploy/nginx-meme.knowstack.space.conf](deploy/nginx-meme.knowstack.space.conf) у `/etc/nginx/sites-available/`, увімкнути, `nginx -t && systemctl reload nginx`.
4. `certbot --nginx -d meme.knowstack.space` для HTTPS.
5. `docker compose up -d --build` з гілки `knowstack-prod`.
