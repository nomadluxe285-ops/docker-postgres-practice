# Node.js та PostgreSQL у Docker

## Мета роботи
Запуск Node.js-застосунку разом із PostgreSQL
за допомогою Docker Compose.

## Запуск
docker compose up --build -d

## Перевірка журналів
docker compose logs

## Перевірка застосунку
http://localhost:3000

## Очікуваний результат
Successfully connected to PostgreSQL!

Дані PostgreSQL зберігаються у томі postgres_data.
