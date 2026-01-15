# Book Shop Backend
Цей проєкт — серверна частина вебзастосунку для роботи з книгами та користувачами.
Сервер побудований на Express.js та використовує MongoDB Atlas як базу даних.
Для взаємодії з базою даних застосовується Mongoose, що дозволяє працювати зі схемами, валідацією та індексацією даних.

Проєкт є навчальним та створений у межах курсу fullstack-розробки.

## Використані технології

- Node.js

- Express.js

- MongoDB Atlas

- Mongoose

- EJS / Pug

- Cookie-parser

## Структура проєкту

```text
.
├── models/          # Mongoose models (Book, User)
├── services/        # Бізнес-логіка та робота з БД
├── controllers/     # Обробка HTTP-запитів
├── routes/          # Express маршрути
├── middlewares/     # Middleware (auth, errors)
├── views/           # EJS та Pug шаблони
├── public/          # CSS та icon
├── db.mjs           # Підключення до MongoDB через Mongoose
└── server.mjs       # Точка входу
```

## Основні маршрути

### Книги

- `GET /books` — список книг

- `GET /books/:id` — деталі книги

### Користувачі

- `GET /users` — список користувачів

- `GET /users/:id` — деталі користувача

## Налаштування та запуск проєкту

### 1. Клонувати репозиторій

```bash
git clone https://github.com/admsldy/homework_67_hillel.git
```

### 2. Встановити залежності

```bash
npm install
```

### 3. Створити файл .env

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/bookshop
```

### 4. Запустити сервер

```bash
npm run dev
```

### 5. Відкрити у браузері

```
http://localhost:3000
```

## Автор

Проєкт виконаний у навчальних цілях у межах курсу з fullstack-розробки.