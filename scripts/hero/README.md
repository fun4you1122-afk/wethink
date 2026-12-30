# The moving hero on the Home page

The page itself is `components/HomeHero.tsx` with `components/hero/`:

| File | What it holds |
| --- | --- |
| `stories.ts` | the words and links of the five stories |
| `scenes.ts` | where every 3D piece stands in every story, and which part of the film or picture sheet it shows |
| `stage.ts` | the 3D engine (plain WebGL2, no library) |
| `hero.module.css` | the layout for every screen, and the first picture before the scripts arrive |

The files in `public/hero/` are made here. `wide` is for computers with a sharp
screen, `slim` for phones and everything else. The page loads only one of the two.

| Made by | Files |
| --- | --- |
| `cut.sh`, then `film.py wide` and `film.py slim` | `film-*.mp4`, and its first picture `film-*.webp` |
| `screens/shoot.mjs`, then `pics.py` | `pics-*.webp`, every picture of the stories in one sheet |
| `stills/stills.mjs`, always last | `still-*.webp`, shown where 3D is not available |

They need `ffmpeg`, Python with Pillow and numpy, and Playwright.

## Putting in another clip

1. In `cut.sh`, change the start, the length and the crop of the clip. About half
   a second to two seconds is enough: it swings gently from one end to the other
   and back. Avoid cuts, flashes and light changes inside it.
2. Run `cut.sh`, then `film.py` for both sizes.
3. If the shape of the clip changed, change its box in `film.py` and in `scenes.ts`.
   The speaker of the opening is also placed in `hero.module.css` (`.upright img`),
   because the page shows that picture before any script runs.
4. Run `stills/stills.mjs`.

Everyone who can be recognised in a clip should be happy to be on the front page.

## Good to know

- The screens in `screens/` are drawings. Their names and figures are examples.
- The icons in `screens/icons/` are [Fluent Emoji](https://github.com/microsoft/fluentui-emoji)
  by Microsoft, MIT licence. They are credited on `/credits`.
- The phones in the Marhaba Thailand story show the real invitation and programme
  pages, and the gate is the one from `public/marhaba/`.
