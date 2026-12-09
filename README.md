# TV Show Explorer

Командний SPA-застосунок Team 2 для пошуку серіалів, перегляду деталей, акторів і епізодів через TVmaze API. Проєкт створюється в межах лабораторної роботи №7 з дисципліни «Інженерія клієнтських веб-систем».

## Технології

- Vue 3 + Composition API + `<script setup lang="ts">`;
- TypeScript у strict mode;
- Vite;
- Vue Router;
- Pinia;
- PrimeVue;
- SCSS + BEM;
- TVmaze API.

## Запуск

Потрібен Node.js **22.22+**.

```bash
npm install
npm run dev
```

## Перевірка якості

```bash
npm run lint
npm run typecheck
npm run build
```

Перед commit Husky автоматично запускає всі перевірки.

## Архітектура

Проєкт використовує Feature-Sliced Design:

- `app` — router, providers і глобальні стилі;
- `pages` — сторінки маршрутів;
- `widgets` — великі UI-блоки;
- `features` — дії користувача;
- `entities` — сутності предметної області;
- `shared` — HTTP-клієнт, спільні UI-компоненти та конфігурація.

Детальний розподіл відповідальності команди — у [TEAM_PLAN.md](./TEAM_PLAN.md).
