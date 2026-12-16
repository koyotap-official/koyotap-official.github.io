# X play traffic and GA4

Game pages that load `assets/browser-game-measurement.js` can send a page view and the first accepted board gesture after consent to KoyoTap Official Site (`G-KT8SK6QRFJ`). Playback of X media belongs in X post analytics. In GA4, use Traffic acquisition and session source/medium `x / organic_social` for visits. Use `game_start` and its `game_id` to count the distinct measured players who actually interacted with the game board. A game opening and a play start are separate observations. The absence of an opted-in event does not establish the absence of a player.

For newly generated X links keep `lang` and any build parameter and append the program's tracking fields. Example:

```text
https://koyotap.com/browser_play/pudding-stack/?lang=ja&utm_source=x&utm_medium=organic_social&utm_campaign=niko_browser_games&utm_content=pudding-stack_ja_20261201
```

Record the public post URL, its final destination, actual publication time, and post label in the marketing records. Compare X impressions and link clicks separately from GA4 sessions and measured players. For post breakdown use Session manual ad content through an exploration or report. Reserve suffix `_qa` for verification traffic and exclude it when comparing posts. Links without the prescribed UTM fields are attributable to X only when an X or t.co referrer survives, with campaign `niko_browser_games_unattributed` and no post label.

## Playgama diagnostics across first-party games

In the KoyoTap Official Site GA4 property, use Reports → Realtime overview → Event count by event name. Look for the following events in the last 30 minutes. They share `game_id`, `ad_provider` (playgama), `ad_format`, `ad_unit` and `ad_status`. Select an event to inspect the available parameter values.

| Event | Meaning |
|---|---|
| `kt_ad_request` | A banner or interstitial request was attempted through the SDK. |
| `kt_ad_banner_viewable` | The banner became viewable. Rendering alone does not count. |
| `kt_ad_interstitial_viewable` | The SDK reported a viewable interstitial after show. |
| `kt_ad_no_fill` | The provider returned an empty result. |
| `kt_ad_error` | An error or timeout occurred. An sdk_ prefix on ad_status indicates a pre-request failure. |

The client counts at most one view per request. For views, `ad_status` identifies the source. `viewable` is an SDK visibility notification and `showing` is the SDK's already visible state. `viewport` is a browser estimate for a rendered banner creative at least 50% in view for one second in a foreground tab. It does not verify the contents of cross-origin frames. Banner auto-refresh is off. Revisit deduplication before enabling refresh. Provider billing, fallback eligibility, earnings and eCPM come from Playgama. Never assign a monetary value to these diagnostics.

Pages with game analytics use their existing adult opt-in and active tag. Other games use a separate adult opt-in in Ad privacy, stored across those games for up to 180 days. They do not use the paused wrapper grant. Their dedicated Google tag uses a separate data layer, no page view, disabled advertising features and a URL without query or fragment. Both paths require permission at the start of the attempt and when sending each event. Skipped ads, QA and preview traffic produce no ad events. Avoid testing by replaying live ads. Run the simulated suite in `tests/game-placements.test.cjs`.

## Adding another game

Add the versioned stylesheet and deferred script to its production HTML, with `data-game` equal to the hosting directory. Verify the game handles actual trusted input on `#game .board` and prevents the default action for accepted gestures. Use an explicit game input hook if a different shell does not meet that contract. Preserve the published HTML includes when replacing a game build. Host/local test views and denied/underage states must create no Google analytics tag. Check the adult consent path, a real board interaction, exclusion of settings/keyboard navigation, and withdrawal in the browser before publishing.

Optional collection starts solely after adult age-range selection and consent. The page URL sent to GA is built from the verified game path and approved campaign fields, and the raw referrer is excluded. The website discloses the data, recipient, analytics retention and withdrawal path. Existing site analytics outside these specific deployed game pages is described in [the pause record](legal-web-pause.md).
