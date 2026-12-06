# roam-owned OAuth setup

Core avatar reads/thumbnail editing and owned animation lookup use Roblox's
cookie-authenticated client, not this OAuth app. This setup is for optional Open
Cloud metadata/inventory enrichment only.

## Affected consumers when there is no valid existing token

- Item ownership instance/add-time enrichment in ItemOwnedPopover and
  listAllUserInventoryItemInstances (ordinary item ownership lookup still exists).
- Group creation date/original-creator and community membership/join-date metadata.
- User-profile locale metadata.
- Deleted-user Open Cloud thumbnail retrieval.
- Open Cloud universe/device-support and single-player follow-join enrichment.
  Missing single-player enrichment now falls back to the existing server-full
  message instead of throwing out of that path.

Source boundaries: utils/cloudAuth.ts, oauth.ts, assets.ts, groups.ts, joinData.ts,
components/group/CreatedDate.tsx, components/pages/DeletedUserPreview.tsx and the
profile page. These features are not all independently live tested.

## Owner-required steps

1. In the owner's Roblox Creator Dashboard, create/configure a public OAuth app
   named roam under the owner's chosen organization. Account/consent steps remain
   with the owner; no new account or payment is needed by this code task.
2. Register an owner-controlled HTTPS redirect URL. Coordinate a dedicated
   callback URL with the drain site owner; do not reuse api.roseal.live. The
   current PKCE flow reads the authorization Location response and does not send
   a client secret from the browser extension.
3. Request the existing read scopes `openid user.inventory-item:read`; verify
   which additional public metadata routes Roblox allows for that app. Do not
   silently broaden scopes or add write permissions to make an unrelated call work.
4. Supply the **public** client ID and exact registered redirect URL to the build
   as `ROAM_OAUTH_CLIENT_ID` and `ROAM_OAUTH_REDIRECT_URI`. Do not embed any client
   secret, token or key. Rebuild and separately verify initial consent, expiry,
   refresh, profile metadata and inventory reads with the owner.
5. Release that capability only after verification. The default build leaves
   these public settings blank and produces a clear error when a new grant or
   renewal would be required. It preserves the existing token storage unchanged.

No OAuth application, grant or API key was created during this task. This is a
concrete remaining owner setup requirement, not a claim of full cloud parity.
