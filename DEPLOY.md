# Розгортання на knowstack-prod (гілка `knowstack-prod`)

Сервер: `ssh knowstack-prod`. Домен: **meme.knowstack.space** (DNS уже вказує на сервер).
Схема така сама, як у `bug-report`: проєкт має власний Compose-проєкт, порти назовні не публікуються,
головний nginx (`msschool-nginx-1`) проксіює за alias `meme-arena-web:8000` через мережу `msschool_default`.

## 1. Код і змінні

```bash
cd /root && git clone -b knowstack-prod https://github.com/krytoipomidor/Meme_battle.git meme-arena
cd meme-arena
cp .env.production.example .env.production && chmod 600 .env.production
python3 -c "import secrets; print(secrets.token_urlsafe(60))"   # -> DJANGO_SECRET_KEY
nano .env.production
```

## 2. Запуск застосунку

```bash
docker compose -p memearena --env-file .env.production up -d --build
docker compose -p memearena ps          # має бути healthy
docker compose -p memearena exec web python manage.py createsuperuser
```

`migrate` виконується автоматично при старті, статика збирається під час build (WhiteNoise).
Дані (SQLite + завантажені мемі) лежать у томі `memearena_data` (`/data`).

## 3. Nginx і сертифікат

Конфіг nginx зашитий в образ `msschool-nginx-1` (`/root/msschool/nginx/nginx.conf`), тому зміна зачіпає **усі** сайти на сервері.

1. Зробити резервну копію `nginx.conf.before-meme-arena-<дата>` поруч (як для попередніх проєктів).
2. Спочатку додати лише блок `listen 80` із [deploy/nginx-meme-arena.conf](deploy/nginx-meme-arena.conf), перезібрати nginx:
   `cd /root/msschool && docker compose -f docker-compose.prod.yml up -d --build nginx`
3. Випустити сертифікат (webroot `/var/lib/letsencrypt`) для `meme.knowstack.space`.
4. Додати блок `listen 443`, знову перезібрати nginx і перевірити `https://meme.knowstack.space/healthz/`.

## Ресурси сервера

На момент підготовки: ~4 ГБ вільного диска (90%), ~0.5 ГБ доступної RAM. Gunicorn налаштований на 2 воркери;
перед `--build` варто виконати `docker system df` / `docker image prune`.

## Обмеження

SQLite і медіа на локальному томі підходять лише для одного інстанса.
