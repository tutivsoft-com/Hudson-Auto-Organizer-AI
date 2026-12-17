# Hudson desktop checks, 17 December 2026

The [plugin](../../../README.md) is desktop-only. These checks used the 3.16.15 snapshot at commit 888250b. GitHub listed 3.16.14 as the latest published release. No release was built or installed.

## Scope and results

Node checked bundle syntax. Seven separate runtime assertions exercised Markdown and arrow rule parsing, duplicate similarity, front matter and code fence filtering, CRLF preservation and rejection of stale line edits.

Playwright ran the checked-in JavaScript and stylesheet in headless Chromium with simulated Obsidian controls, workspace, clipboard and in-memory vault. Network requests were blocked or answered by fixtures. These screenshots show plugin output in that harness. Native window layout, disk behavior, live AI, account access, checkout and settlement remain unverified.

| Screen | What the check showed |
| --- | --- |
| [Account](01-account.jpg) | Missing email triggered validation. Signed-out balance refresh was disabled. |
| [Organization rules](02-rules.jpg) | Setup blocked a first preview. Saving while offline reported an error. Use default enabled manual filing. |
| [Advanced settings](03-advanced.jpg) | Switched workflows, toggled learning and sharing, edited exclusions and rejected a path outside the vault. A valid Markdown path opened in the simulated workspace. |
| [Instructions](04-instruction.jpg) | Empty input stayed open. Ctrl+Enter submitted a folder name and opened the picker. |
| [Deferred review](05-deferred.jpg) | Stop during a delayed move finished one of two moves. The other note remained pending. Review and log buttons requested the corresponding files. |
| [Manual review](06-review.jpg) | Invalid destinations were marked invalid. Selection controls and source navigation worked. |
| [Move result](07-moved.jpg) | Moved one file into Projects, opened its destination and restored its original path with Undo. |
| [Line filing](08-lines.jpg) | Tried all three filing modes and grouped lines. Appending one line preserved the other. Undo restored both notes and refused to overwrite a subsequent edit in a separate run. |
| [Exact duplicates](09-duplicates.jpg) | Refresh found the identical pair. Applying moved one copy to Deleted. Undo restored the pair. |
| [Help](10-help.jpg) | Opened Help, returned to settings, viewed diagnostics and exercised copy with a mock clipboard. |

## Open issue with Check payment

To reproduce offline, give the test account a saved pending checkout with an existing checkout ID. Select **Check payment** once per fixture. Compare the pending record before and after each failed attempt.

| Fixture | Observed result |
| --- | --- |
| Request throws | Retry message and unchanged pending record |
| HTTP 503 or HTTP 200 with empty JSON | Incorrect "Purchase status checked" message and unchanged pending record |
| Sign out while a purchase is pending, then check again | Same incorrect message even though no lookup was possible |
| Matching pending response | Purchase remained pending |
| Matching expired response | Expiry recorded and pending entry cleared |

A failed or unavailable lookup should report that the status could not be verified and preserve the purchase for retry. The status message alone does not confirm payment or a credit grant.
