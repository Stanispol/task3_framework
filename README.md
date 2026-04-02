Приложение на Node.js с Express, которое:
- Читает настройки из **config.json**, **.env**, **CLI аргументов** с приоритетом `CLI > ENV > config.json`.
- Проводит **раннюю проверку конфигурации** и не запускается при ошибках.
- Ограничивает запросы браузера **только для доверенных источников** (CORS).
- Ограничивает **частоту запросов** (rate limiting) отдельно для GET и POST маршрутов.
- Добавляет **защитные заголовки** для безопасности (`X-Frame-Options`, `X-Content-Type-Options`, `Cache-Control`).
- Реализует **две среды работы**: DEV (подробные ошибки) и PROD (краткие ошибки, строгие лимиты).

---

## Установка

1. Клонируем проект (если ещё не клонирован):

```bash
git clone <ссылка на репозиторий>
cd task3
Устанавливаем зависимости:
npm install
Создаём .env (пример):
PORT=4000
MODE=dev
TRUSTED_ORIGINS=http://localhost:3000,http://example.com
RATE_LIMIT_READ=15
RATE_LIMIT_WRITE=5
Запуск
DEV режим:
npm run dev
PROD режим:
npm run prod
CLI параметры: можно переопределять конфигурацию при запуске
node src/app.js --port=5000 --mode=prod
Тестирование
CORS
Недоверенный origin:
curl -i http://localhost:4000/items -H "Origin: http://evil.com"
# → 403 Forbidden
Доверенный origin:
curl -i http://localhost:4000/items -H "Origin: http://localhost:3000"
# → 200 OK
Rate Limit
GET /items (лимит 15):
1..20 | ForEach-Object { curl -s -o $null -w "%{http_code}`n" http://localhost:4000/items }
# первые 15 → 200, остальные → 429
POST /items (лимит 5):
1..6 | ForEach-Object { curl -X POST -H "Content-Type: application/json" -d "{\"name\":\"Test\"}" -s -o $null -w "%{http_code}`n" http://localhost:4000/items }
# 6-й запрос → 429
Защитные заголовки
Заголовки в ответе:
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Cache-Control: no-store
Критичные настройки
PORT — порт, на котором запускается сервер. Ошибочный порт → сервер не стартует.
MODE — влияет на поведение приложения (DEV/PROD). DEV → подробные ошибки, PROD → строгие.
TRUSTED_ORIGINS — список доверенных источников для браузера. Ошибка → блокировка запросов.
RATE_LIMIT_* — ограничение частоты запросов. Неправильные значения → сервер не запускается.