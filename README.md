# Hudson Auto Organizer AI

Organize notes with per-vault folder rules, manual filing, optional move learning and AI routing. This plugin is desktop-only.

The [17 December desktop checks](docs/ui-verification/2026-12-17/README.md) cover the 3.16.15 development snapshot on main. The latest published release verified on that date was 3.16.14.

## Release 3.16.14

Uses the owner-funded OpenRouter connection for all AI actions and improves runtime diagnostics. Local build and tests passed. [Published on GitHub](https://github.com/tutivsoft-com/Hudson-Auto-Organizer-AI/releases/tag/3.16.14) and confirmed in Obsidian Community on 4 December 2026.

## Use

Enable the plugin and open its settings. Keep the PARA default or save your own organization rules. Right-click a note, selection or folder to choose manual destinations, organize with AI or inspect duplicates. Preview files and lines before applying, or choose the automatic folder workflow in settings. Stop leaves remaining items pending. Use Undo last Auto Organize run to restore supported changes; later edits are protected.

Manual destinations and line filing work without AI credits. Exact duplicate checks compare full note contents locally. Deleted copies move into a recoverable Deleted folder; they are not permanently removed. Review and operation reports stay in the vault.

## AI and accounts

AI actions use the owner-funded OpenRouter connection. Personal API keys, provider choices and endpoint overrides are ignored. AI routing sends bounded note excerpts and relevant destination excerpts to OpenRouter. Duplicate similarity checks send selected excerpts for embeddings. Organization rules are saved separately for each vault. Owner rules and plaintext provider credentials are excluded from the public package.

AI planning uses a connected Constance account and organize-run credits, including planning cancelled after a response. Manual filing and local duplicate previews do not use AI credits. Current offers and balances come from Constance at https://app.tutivsoft.com. Open the checkout link returned by that service. A browser return alone does not grant credits.

## Privacy and recovery

For single-note AI routing, **Send note text for AI routing** controls whether to include note and destination excerpts. Requests still include the instruction, file name and folder paths. With **Learn from my file moves** enabled, prior examples can include file names, source and destination folders, and move counts. Folder planning, line suggestions and similarity checks use their own inputs.

Settings, session credentials, rules and undo history are stored locally. Notes stay local except the excerpts sent for requested AI actions. Account requests do not include note bodies. Anonymous fixed-name usage events use the existing analytics service. The local diagnostic buffer is separate from automatic startup and plugin error reports sent to Datadog. Reports include the plugin version, platform, error details and recent action names. Credentials are redacted; failure details can include paths or content. Do not share keys or session tokens.

## Earlier release 3.16.9

Improves settings and deferred review. Limits the excerpts used in organization workflows. [Release on GitHub](https://github.com/tutivsoft-com/Hudson-Auto-Organizer-AI/releases/tag/3.16.9).

## Version 3.16.7

Fix routing privacy, duplicate workflows, and attachment handling.

Requires Obsidian 1.11.4 or later. [GitHub releases](https://github.com/tutivsoft-com/Hudson-Auto-Organizer-AI/releases).
