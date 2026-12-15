# KoyoTap browser game releases

The first-party games on koyotap.com share the Playgama placement code in assets/game-placements.js. This applies to current and future releases for every channel, including Niko, Fuyuki and Toto. Keep X-only games under browser_play. Do not add a catalog or home link for an unlisted game.

## Before publishing a game or replacing a build

1. Keep the existing Google Analytics and H5 settings intact. Never copy ad tags into portal, LINE, QA, video or app exports. The shared browser-game-measurement.js and play.js entry scripts already mount ads on first-party game paths. Keep the measurement tag only where the game has an independent analytics integration. Single-file games and games without a shared loader use the direct deferred tag.
2. After the build, run `node scripts/sync-game-placements.cjs` and include any updated HTML in the release. Run `node scripts/sync-game-placements.cjs --check` and `node scripts/verify-h5.cjs`. Keep the sync step in every new export path. For raw HTML with no head add the shared script explicitly. Only game entries belong directly under browser_play.
3. The default standalone layout uses a direct child main element or data-kt-stage and a result with class result plus button #retry. Custom games can use data-kt-result and data-kt-retry together. Hide the result with hidden outside the result phase. Register custom controls in game-placements.js, test the actual round boundary and resume exactly once. Never interrupt active play, a level transition, manual reset or a load-error retry. Canvas wrappers must opt into the replay callback only at the end of a round. Keep the bottom ad space clear and check touch coordinates when resizing.
4. Check each new title locally with a simulated provider and no live ad requests. Run `node --test tests/*.test.cjs` with Node 22+ and jsdom 24.1.0 available to Node. Check phone layout, no fill, a second retry within 120 seconds, refusal, minors and GPC/DNT. Confirm that the published game loads the intended script without triggering a live ad during verification.

## Policy

Use the existing non-personalized Starter configuration. Check again before changing the provider tier or enabling MCM. Only a Tokyo time zone and a successful JP connection check permit automatic requests. South Korea, other countries and unknown locations require an explicit adult opt-in on that page. Ad opt-out is shared across games. Analytics consent is separate. Keep the disclosure in privacy-policy.html current. To suspend Playgama, set enabled to false at the top of assets/game-placements.js and publish that file. Keep ads.txt and the Google H5 kill switch intact.
