# Team 2 — TV Show Explorer

## Тема

Командний SPA-застосунок для пошуку та перегляду серіалів, акторів і епізодів через TVmaze API.

## Учасниця 1 — PM + розробниця

**Зона відповідальності:**

- створення GitHub Issues, Project-дошки, правил гілок і Pull Request;
- Vite, Vue, TypeScript, Pinia, Vue Router, PrimeVue;
- ESLint, Husky, CI та deployment;
- FSD-структура: `app`, `shared`, `widgets`;
- router, lazy routes, 404;
- Header та shared UI: `AppButton`, `AppModal` зі slots, `AppLoader`, `EmptyState`;
- сторінка деталей серіалу: `/shows/:id`;
- відображення акторів та епізодів;
- README і фінальна інтеграція.

**Основні папки:**

```text
src/app
src/shared
src/widgets/app-header
src/pages/show-details
src/pages/not-found
```

## Учасник 2 — каталог, API, пошук і фільтри

**Зона відповідальності:**

- TVmaze API та HTTP-клієнт;
- `showRepository`, типи, DTO та mapper;
- каталог серіалів: `/shows`;
- `ShowCard`;
- пошук із debounce;
- фільтрування за жанром;
- сортування;
- pagination;
- синхронізація `q`, `genre`, `page` з `route.query`;
- loading, error, empty та retry стани;
- composables `useShows`, `useShowFilters` або `useDebounce`;
- prefetch сторінки деталей при наведенні на картку.

**Основні папки:**

```text
src/entities/show
src/features/search-shows
src/features/filter-shows
src/widgets/show-catalog
src/pages/catalog
```

## Учасник 3 — Watchlist, оцінки, форми та Pinia

**Зона відповідальності:**

- Pinia setup store;
- додавання та видалення серіалу з watchlist;
- статуси: «Планую дивитись», «Дивлюсь», «Переглянуто»;
- сторінка `/watchlist`;
- оцінка серіалу від 1 до 10;
- сторінка `/my-ratings`;
- форма додавання у watchlist;
- форма оцінки або нотатки до серіалу;
- валідація полів і pending state;
- persistence у `localStorage`;
- темна тема;
- анімація списків через `TransitionGroup`.

**Основні папки:**

```text
src/features/watchlist
src/features/rate-show
src/entities/watchlist
src/pages/watchlist
src/pages/my-ratings
```

## Маршрути

```text
/shows              — каталог
/shows/:id          — деталі серіалу
/watchlist          — обрані серіали
/my-ratings         — власні оцінки
/about              — про проєкт
/:pathMatch(.*)*    — 404
```

## Розширення

1. Lazy routes.
2. Prefetch details.
3. KeepAlive для каталогу.
4. Темна тема з persistence.
5. Анімація списків.

## GitHub Issues

1. Project setup: Vue, FSD, Router, Pinia, CI.
2. TVmaze HTTP client and Show Repository.
3. Shows catalog with search, filters and pagination.
4. Show details with cast and episodes.
5. Shared UI and application layout.
6. Watchlist Pinia store with localStorage persistence.
7. Watchlist and rating forms with validation.
8. Final README, deployment and responsive testing.

## Git workflow

- `main` — стабільна гілка, прямий push заборонений.
- Кожна задача виконується в окремій гілці: `feature/...`, `fix/...` або `chore/...`.
- Кожен Pull Request повинен мати один review/approve від іншого учасника.
- PR має посилатися на Issue: `Closes #N`.
- Перед merge мають пройти CI: ESLint, `vue-tsc --noEmit` та build.
- Використовуємо Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`.
- Squash merge не використовуємо, щоб історія внеску всіх учасників залишалась видимою.

## Розподіл review

- PM review-ить PR учасника 2.
- Учасник 2 review-ить PR учасника 3.
- Учасник 3 review-ить PR PM.
