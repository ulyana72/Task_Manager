# Task Manager (Уровень 1)

Веб-приложение для управления задачами.

**Стек:** React + JavaScript, Node.js (Express), PostgreSQL, Python, Git.

## Что делает каждый файл

- `init.sql` — SQL-скрипт создания таблицы `tasks` (первичный ключ, типы данных, ограничения статуса).
- `export_tasks.py` — Python-скрипт: подключается к PostgreSQL, выгружает все задачи и сохраняет в `tasks.csv`.
- `.gitignore` — список файлов и папок, которые не попадают в Git (`node_modules`, `.env`, `tasks.csv`).
- `backend/package.json` — зависимости backend и команда запуска (`npm start`).
- `backend/.env` — настройки подключения к PostgreSQL (хост, порт, пользователь, пароль, имя БД). Не коммитится в Git.
- `backend/db.js` — пул подключений к PostgreSQL через библиотеку `pg`.
- `backend/index.js` — точка входа Express-сервера, подключает CORS, JSON-парсер, маршруты и обработку ошибок.
- `backend/routes/tasks.js` — маршруты API: `GET /tasks`, `POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`.
- `backend/controllers/tasksController.js` — логика CRUD: получение списка, создание, смена статуса, удаление.
- `frontend/package.json` — зависимости frontend и команда запуска (`npm run dev`).
- `frontend/vite.config.js` — конфигурация сборщика Vite (порт 5173).
- `frontend/index.html` — HTML-шаблон страницы.
- `frontend/src/main.jsx` — точка входа React-приложения.
- `frontend/src/App.jsx` — главный экран: форма создания задачи, таблица задач, смена статуса через `select`, кнопка удаления.
- `frontend/src/index.css` — стили интерфейса.

## Требования

- Node.js 18+
- PostgreSQL 14+
- Python 3.10+

## Инструкция по запуску

### 1. База данных
1. Открыть pgAdmin 4, подключиться к серверу PostgreSQL.
2. Создать базу данных `task_db`.
3. Открыть Query Tool для `task_db`, вставить содержимое `init.sql` и выполнить (F5).

### 2. Backend
```bash
cd backend
npm install
npm start
```
Сервер запустится на http://localhost:4000.

### 3. Frontend
Открыть второй терминал:
```bash
cd frontend
npm install
npm run dev
```
Открыть в браузере http://localhost:5173.

### 4. Python-скрипт экспорта
В корне проекта:
```bash
pip install psycopg2-binary
python export_tasks.py
```
В корне появится файл `tasks.csv`.

## Как проверить работоспособность

1. Запустить backend (`npm start`) и frontend (`npm run dev`).
2. Открыть http://localhost:5173.
3. Ввести название и описание задачи, нажать «Создать» — задача появится в таблице.
4. Сменить статус через выпадающий список (`new` → `in_progress` → `done`).
5. Нажать «Удалить» и подтвердить — задача исчезнет из таблицы.
6. Проверить API напрямую: открыть http://localhost:4000/tasks — вернётся JSON со списком задач.
7. Запустить `python export_tasks.py` — появится `tasks.csv` с выгруженными задачами.