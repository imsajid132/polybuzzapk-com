## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## This site

One page carries the site: the PolyBuzz APK download. PolyBuzz left the App Store
on 15 October 2026 and Google Play on 5 December 2026, so the search demand is
people trying to get it onto Android. Copy lives in `src/data/`, never inline in a
page, so the wording can be reviewed in one place.

The file we host is the original developer-signed APK, not a mod. Copy must never
claim unlocked membership, free coins or removed ads, and must not explain how to
defeat the app's content filter.
