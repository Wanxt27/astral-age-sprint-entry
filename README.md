[![Make.fun](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c.svg)](https://make.fun/c/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![Rank](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/Wanxt27/astral-age-sprint-entry/rank.svg)](https://make.fun/c/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![Reward](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/Wanxt27/astral-age-sprint-entry/reward.svg)](https://make.fun/c/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)

# Astral Age — Pilot of the Hooded Traveller

A vertical video, 48 seconds long, as the pilot for an 80s New Age space magic
fantasy series, for the [Astral Age Sprint: One Minute of Star Magic](https://make.fun/c/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
bounty on make.fun.

A hooded traveller crosses a violet nebula world — past chrome monoliths and
floating pyramids, through a storm of chrome birds — to a levitating gateway,
steps through the light, and is remembered on a clifftop under the ringed
planet, looking back at the viewer.

## The 8 shots (6 seconds each)

1. **Opening hook** — the hooded traveller silhouetted against a huge ringed
   planet and nebula sky, glowing sigil in hand.
2. **The monolith** — a chrome geometric pyramid rises from a starfield sea.
3. **The sigil path** — the traveller walks a glowing sigil path between
   floating chrome pyramids.
4. **Close-up** — the traveller's hood and the luminous star-map sigil on the
   face, cyan eyes.
5. **Nebula storm** — chrome birds trail ribbons of magenta and cyan light.
6. **The gateway** — the traveller reaches a levitating chrome ring of light.
7. **Through the light** — the gateway opens; the traveller steps through
   blinding pastel light.
8. **Finale** — the traveller remembered: same hooded figure on a clifftop
   under the ringed planet, sigil glowing, looking back at the camera.

The same traveller — deep indigo cloak, magenta star-map sigil, small glowing
cyan orb — appears in shots 1, 3, 4, 6, 7 and 8, so the character met in the
opening is the one remembered at the end.

## How it was made

Everything in the video is original, made for this entry in this session:

- **Stills** (`frames/shot-1.png` … `frames/shot-8.png`): eight original
  vertical illustrations, generated with a generative image model from the
  shot descriptions above, in one consistent palette — deep indigo/violet
  nebula, chrome silver, hot magenta and cyan glow, 80s airbrush grain.
- **Sound**: an original ambient pad synthesised with ffmpeg only — layered
  sine chords (A1/A2/E3/A3/E4/A4) with slow fades and a gentle tremolo
  shimmer. No borrowed music, no samples.
- **Assembly** (`build-video.mjs`): each still plays for six seconds with a
  slow Ken Burns zoom/pan (alternating zoom-in / zoom-out), cut together at
  30 fps, 1080x1920, H.264 + AAC. Run it with `node build-video.mjs` to
  reproduce `video.mp4` and `keyframes.jpg` from the frames.
- **Sheet** (`keyframes.jpg`): the 8-still sheet the judge sees, made from
  `video.mp4` with the kit's exact commands (1004x886).

## Files

- `video.mp4` — the pilot: 48 s, 1080x1920, H.264 + AAC.
- `keyframes.jpg` — the sheet of 8 stills from `video.mp4`.
- `frames/` — the eight original stills the video is built from.
- `build-video.mjs` — the program that made the video (audio + assembly +
  sheet) on the builder's own machine.
- `main.ts` — the entrypoint make.fun runs: copies `keyframes.jpg` to
  `/output/entry.png` and prints that path. Standard library only.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the claim wallet for this entry.
