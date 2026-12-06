# roam 3.0.0 compatibility audit

Audit date: 2026-12-05. Derived from RoSeal 2.1.68 plus the fixes recorded in
FORK-NOTES.md. Upstream 2.1.69 (`3abd2af`) was reviewed: it adds website export
messaging/handlers and a version change, not a V4 migration. roam retains the
existing settings export/import instead of adopting the upstream website bridge.

## Verified sources and changes

| Area | Evidence / actual consumer | Result |
| --- | --- | --- |
| Avatar API retirement December 11 | https://devforum.roblox.com/t/official-list-of-deprecated-web-endpoints/62889/126 ; https://create.roblox.com/docs/cloud/reference/domains/avatar.md | Migrated current/user avatar reads, worn asset IDs, body colors, scales, avatar type, assets, thumbnail configuration, outfit create/update/details to V4. Kept supported V2 outfit listing and V1 avatar rules/redraw. Removed unused legacy avatar and metadata functions. Outfit deletion uses the documented V1 delete route. |
| V4 schema / field masks | Creator Hub models above; Roblox's current published client https://www-assets.roblox.com/_next/static/chunks/0otet6zo9suth.js (SHA256 e2b10b6decf86d95519630babb06e43cada6eefe18c50800db73543360d7740b) | Adapter unwraps avatarModel/avatarConfigurations and converts body-color field names. Uses exact UpdateAssets/UpdateScales/UpdateBodyColors/UpdateAvatarType/UpdateThumbnailCustomizations masks seen in Roblox's own client. Thumbnail writes retain the other thumbnail type. Unrelated background/frame/emote fields are omitted. A false success response rejects instead of reporting a save. |
| React editor identity and appearance | Earlier live Roblox inspections showed color-mode-dark and missing legacy user-data meta | Existing modal/theme/preview/slider/autocomplete fixes retained. Shared identity now falls back to app-launch-info plus user details, including real age/subscription fields. Avatar rules load directly instead of relying only on a legacy editor event. |
| Role descriptions | https://devforum.roblox.com/t/official-list-of-deprecated-web-endpoints/62889?page=5 ; GroupRoleDetails | Role description is optional. No role-description string dereferences were found in group UI. Empty/removal schedule does not justify unrelated group rewrites. |
| Group membership privacy/rates | https://devforum.roblox.com/t/updated-upcoming-changes-to-groups-api/4109666 ; group membership readers | Inspected callers. Private access/403 is not bypassed. No permission/rate-limit relaxation. TargetDisplayName is additive, not a reason to delete existing TargetName handling. Group changes are not claimed live verified. |
| CAPTCHA conflict report | https://devforum.roblox.com/t/impossible-captcha-press-and-hold/4895586 ; helpers/hijack/fetch.ts and xhr.ts | Global interception is a plausible interaction surface, not a reproduced cause. No challenge bypass, solver, blanket allowlist, or speculative event rewrite was added. Still requires controlled reproduction. |
| Badge challenge report | https://devforum.roblox.com/t/badgeservicecheckuserbadgesasync-occasionally-fails-with-challenge-is-required-to-authorize-the-request-in-studio/4668844 | The report concerns a Studio/game service path; it does not establish a browser-extension defect. No speculative badge API changes. |
| Avatar joint upgrade / backgrounds / makeup | https://devforum.roblox.com/t/weekly-recap-november-30-december-4-2026/5016804 ; V4 definitions | Engine joint upgrade is not a browser UI migration. No new posing/picker feature added. Partial V4 writes avoid clearing backgrounds/profile frames. |
| Missing avatar search / accessory limits | Upstream issue reports #19 and #18; existing React hooks and avatar rules | Reports are not reproduced facts. Rules now come directly from the supported API. No promise of bypassing Roblox's enforced limits, and no speculative React search rewrite. |

## Independence and retained dependencies

The product, generated locale display text, manifest, onboarding, icon, settings,
export filename, download/support/changelog links and release artifacts identify
roam. The original copyright, AGPL license and explicit RoSeal provenance remain.
Raw upstream translation catalogs are retained as source material; the build
rebrands display strings at the locale boundary for every generated language.

Compatibility identifiers intentionally remain `roseal`: storage and migration
keys, CSS classes, message names, translation keys, tracking parameters, Firefox
add-on ID and the Chromium public key. Changing these mechanically could lose
settings or break protocol compatibility. The existing installed folder stays
`outputs/RoSeal-fixed`; do not delete/reinstall it just to rename the product.

Upstream alerts, agreements timestamps, cached launch kill switches and website
export bridge no longer control roam. Website, support and changelog links use
drain.baby/roam or glumly/Roam. Friend-share copying uses Roblox's returned short
URL; server-share links go directly to Roblox instead of an upstream landing page.

Five optional public JSON datasets still use data.roseal.live: grouped data
centers (region labels), experience countdowns, community/wiki links, experiment
metadata, and shared-experience-pass metadata. The Fluent emoji artwork CDN also
retains its original upstream repository reference. These are disclosed external
dependencies, not roam-owned services. No undocumented drain API was invented.
Their removal can degrade those optional features; local settings, avatar reads,
thumbnail editing and regular Roblox APIs do not require upstream launch data.

## OAuth differences and owner setup

No new authorization or refresh is sent to RoSeal's original OAuth application.
Already stored, unexpired tokens can still serve their existing authorized reads
until expiry; their storage is not erased. New/expired OAuth sessions require a
roam-owned application. See OAUTH-SETUP.md for affected features and concrete setup.
The inherited under-13 API-key path is unchanged apart from display names; it is
not exercised in validation and no keys were created, copied or printed.

## Validation and limits

- Production Chromium build succeeds; targeted lint succeeds (upstream Biome
  schema-version informational notice remains).
- Six contract tests exercise response conversion, mask scope, thumbnail-type
  preservation, partial outfit updates, rejection handling and branding.
  They use a mocked HTTP boundary and never save the user's avatar.
- A real, unauthenticated official V4 read for public user 1 returned an avatar
  model with 17 assets and emotes/background/thumbnail/frame configuration keys.
- Earlier Nov22 UI fixes had live rendering checks. The new roam/V4 build has
  **not** been reloaded in the owner's browser: the owner cannot reload now.
  Current authenticated reads, saves, outfit mutations, account switching and
  other extension features are not claimed live accepted.
- No store release, upstream PR, drain site modification or deployment was made
  by this checkout task. No new owned-emote picker was added.

This audit covers concrete consumers and reported changes; it is not a guarantee
that every inherited extension feature or future Roblox change works.
