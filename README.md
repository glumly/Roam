# roam

An independent Roblox browser extension maintained by coy / drain, derived from
[RoSeal](https://github.com/RoSeal-Extension/RoSeal).

Original Copyright (C) 2022-2026 roseal.live. Licensed under [AGPL-3.0](LICENSE).
This is not an official RoSeal or Roblox release.

Downloads and installation: https://drain.baby/roam/

Source and issues: https://github.com/glumly/Roam

## Build

Install Bun, then run:

```sh
bun install --frozen-lockfile
bun ./scripts/build.ts --target chrome --release
```

The unpacked extension is written to `dist/`. Firefox builds use `--target firefox`.
Firefox installation requires signing or temporary loading in Developer Edition.
No store release is implied. `src/manifest.jsonc` is the release identity.

## Compatibility

Internal `roseal` settings keys, CSS classes and protocol identifiers are retained
so existing data continues to work. Export/import remains in settings > management.
Accounts Manager credentials are excluded from transferable exports.
Keep your existing unpacked folder and click Reload after updating its files.

See [FORK-NOTES.md](FORK-NOTES.md) and [COMPATIBILITY.md](COMPATIBILITY.md) for changes,
verified behavior, external service dependencies and current limitations.
