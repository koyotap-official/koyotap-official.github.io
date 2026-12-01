# X play traffic and GA4

The ten game pages that load `assets/browser-game-measurement.js` can send a page view and the first accepted board gesture after consent to KoyoTap Official Site (`G-KT8SK6QRFJ`). Playback of X media belongs in X post analytics. In GA4, use Traffic acquisition and session source/medium `x / organic_social` for visits. Use `game_start` and its `game_id` to count the distinct measured players who actually interacted with the game board. A game opening and a play start are separate observations. The absence of an opted-in event does not establish the absence of a player.

For newly generated X links keep `lang` and any build parameter and append the program's tracking fields. Example:

```text
https://koyotap.com/browser_play/pudding-stack/?lang=ja&utm_source=x&utm_medium=organic_social&utm_campaign=niko_browser_games&utm_content=pudding-stack_ja_20261201
```

Record the public post URL, its final destination, actual publication time, and post label in the marketing records. Compare X impressions and link clicks separately from GA4 sessions and measured players. For post breakdown use Session manual ad content through an exploration or report. Reserve suffix `_qa` for verification traffic and exclude it when comparing posts. Links without the prescribed UTM fields are attributable to X only when an X or t.co referrer survives, with campaign `niko_browser_games_unattributed` and no post label.

## Adding another game

Add the versioned stylesheet and deferred script to its production HTML, with `data-game` equal to the hosting directory. Verify the game handles actual trusted input on `#game .board` and prevents the default action for accepted gestures. Use an explicit game input hook if a different shell does not meet that contract. Preserve the published HTML includes when replacing a game build. Host/local test views and denied/underage states must create no Google analytics tag. Check the adult consent path, a real board interaction, exclusion of settings/keyboard navigation, and withdrawal in the browser before publishing.

Optional collection starts solely after adult age-range selection and consent. The page URL sent to GA is built from the verified game path and approved campaign fields, and the raw referrer is excluded. The website discloses the data, recipient, analytics retention and withdrawal path. Existing site analytics outside these specific deployed game pages is described in [the pause record](legal-web-pause.md).
