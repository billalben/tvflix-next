# Tvflix (Next.js)

Movie browser migrated from the vanilla [project-js](https://github.com/billalben/movie-app) app. Uses Next.js App Router, Tailwind CSS, and server-only TMDB API calls.

## Setup

1. Copy the environment template:

```bash
cp .env.example .env.local
```

2. Add your [TMDB API key](https://www.themoviedb.org/settings/api) to `.env.local`:

```
TMDB_API_KEY=your_key_here
```

3. Install and run:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route                                            | Description                                        |
| ------------------------------------------------ | -------------------------------------------------- |
| `/`                                              | Home — hero slider + upcoming, trending, top rated |
| `/movie/[id]`                                    | Movie detail, trailers, recommendations            |
| `/movies?with_genres=28&name=Action`             | Discover by genre                                  |
| `/movies?with_original_language=en&name=English` | Discover by language                               |

## Architecture

- **Server:** `lib/tmdb/*` — all TMDB fetches; API key never sent to the client
- **Server Actions:** search and discover pagination
- **Client:** hero slider, mobile menu/search, search debounce, load more

The original [project-js](https://github.com/billalben/movie-app) repo remains as a reference only.
