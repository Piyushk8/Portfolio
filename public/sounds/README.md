# Interface sound assets

Four recorded sounds for the portfolio's sonic identity (PIYUSH.K — SONIC SYSTEM 01).

| File | Original title | Creator | Source page |
| --- | --- | --- | --- |
| `theme-awakening.mp3` | Sharingan Sound | Ol Complex | https://samplefocus.com/samples/sharingan-sound |
| `navigation.mp3` | Interface 12 | SoundReality | https://pixabay.com/sound-effects/film-special-effects-interface-12-204786/ |
| `section-transition.mp3` | Modern Interface - Swoosh - Whoosh Small 01 | RescopicSound | https://pixabay.com/sound-effects/film-special-effects-modern-interface-swoosh-whoosh-small-01-230466/ |
| `button-click.mp3` | Soft UI Click | Universfield | https://pixabay.com/sound-effects/film-special-effects-soft-ui-click-147352/ |

## License notes

- `theme-awakening.mp3`: Sample Focus lists the sample under "Standard Licensing - Royalty
  Free". Check the current Sample Focus license terms on the source page before commercial
  deployment; the page is the authority.
- `navigation.mp3`, `section-transition.mp3`, `button-click.mp3`: downloaded from Pixabay
  on 2026-12-21 and used under the
  [Pixabay Content License](https://pixabay.com/service/license-summary/). Free for
  commercial and non-commercial use, no attribution required. Redistribution of the files
  as standalone assets is not permitted; they are used here as part of the site.
- `section-transition.mp3` was reported elsewhere as a Freesound listing under CC BY-NC
  4.0. The copy used here comes from the Pixabay page above, which states the Pixabay
  Content License. Re-check that page if you monetize.

## Processing applied

`theme-awakening.mp3` (Sharingan Sound, 1.90 s original):

- Kept the 0.20 s to 0.65 s window: the activation transient and the shimmer that follows.
- Playback rate 0.90 (asetrate + resample), which lowers the pitch slightly.
- Low-pass at 6 kHz to tame the sharp top end.
- Very subtle echo (45 ms, 12% wet) for a hint of space.
- 30 ms fade-in, 180 ms fade-out.
- Result: 0.45 s, mono, 160 kbps.

The other three were trimmed only: leading silence and the long decay tail were cut, and
the result re-encoded to 160 kbps MP3. No EQ, compression or other character changes.

| File | Original length | Final length | Kept window |
| --- | --- | --- | --- |
| `theme-awakening.mp3` | 1.90 s | 0.45 s | 0.20 s to 0.65 s |
| `navigation.mp3` | 1.54 s | 0.65 s | 0.00 s to 0.62 s |
| `section-transition.mp3` | 1.90 s | 1.22 s | 0.26 s to 1.45 s |
| `button-click.mp3` | 1.04 s | 0.26 s | 0.13 s to 0.34 s |

## Playback

`src/lib/sounds.ts` is the single sound manager. Per-sound volume levels:

| Sound | Volume |
| --- | --- |
| Theme toggle | 0.14 |
| Navigation | 0.14 |
| Section transition | 0.10 |
| Button click | 0.16 |
| Soft click | 0.09 |

The theme toggle is the only sound with anime-inspired character; the rest read as a
quiet futuristic interface.
