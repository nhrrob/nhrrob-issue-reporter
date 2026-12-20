# Notes

What was done and what is left open, one section per day, newest first.

## 2026-12-20

- WordPress.org approved the plugin. 0.6.3 is the first version released there; its code is the approved zip, unchanged.
- `dev` caught up with `main` (it was 65 commits behind), so both hold the same plugin again. Only docs, `.claude/` and the label workflow differed.
- `README.md` rewritten for the public repository: what the plugin does, screenshots, install, development, contributing.
- The seven listing screenshots taken again: the Inbox ones still said "Send to GitHub", which 0.6.0 changed to "Send as an issue". They come from a clean WordPress 7.2 now, without other plugins' menus.
- Checked on that clean site with GitHub stubbed: opening the app makes no request to GitHub, visitors get nothing from the widget, feedback from an editor reaches the Inbox and goes out as an issue.
- The whole changelog rewritten in the new shared format, with release dates from git. Same facts, plainer words.
- A new banner (option B of three) and the seven screenshots taken again, all one size, framed with a headline, on a clean site with only the free plugin. Scripts and sample data are in `docs/wporg/`.

## 2026-12-16

- WordPress.org's first review of 0.6.2 asked for three things, fixed in 0.6.3 on `wporg-review-fixes`. The readme's "nothing goes to a third party until you send an issue to GitHub" now holds for everything the plugin does: it talks to GitHub only, and the Inbox has a `nhrrobIssueReporter.inboxActions` filter for buttons from another plugin. `nhr_admin_parent_menu` is now `nhrrob_admin_parent_menu`, and `window.nhrUi` is now `window.nhrrobUi` so the same remark doesn't come back. `find-similar-issues` no longer saves a `repo` it is given, since it is marked read-only.
- `/wporg-ready` on 0.6.3: the dark page is a prefixed class set by `AppShell`, not `html:has()` rules; the checklist rule's selector is scoped under its class; the last `nhr_admin_parent_menu` in the changelog and the "paid add-on" wording in `CLAUDE.md`, the decisions and the notes are gone. Plugin Check on the unzipped 0.6.3 package: no errors or warnings.
- The feedback widget's short class names (`.w`, `.w-panel`, `.stage`) now start with `nhrrob-issue-reporter-`, so every selector in both stylesheets carries the prefix. Checked in light and dark on nhrrob-dev. `nhrir-` was considered and left: it would mean two prefixes, or renaming the whole app's CSS.
- NHR Suite 0.1.1 (branch `nhrrob-prefix`) answers both the old and the new names, so the single menu keeps this screen. The other NHR plugins still read the old names until they are released again.

## 2026-12-12

- NHR Social Login was approved on WordPress.org, so this plugin is next. `/wporg-ready --fix` on `main` (0.6.1), with what the reviews of Post Insights and Social Login asked about checked up front: nonces, outside requests before opt-in, logging users in, tables, SQL, readme headings, CSS outside the app.
- Clean: no user is created or logged in, no tables, no SQL but the uninstall's prepared `DELETE`, every route behind `can_manage()` and the REST nonce (`POST /feedback` behind `can_send()`), one `$_GET` that only preselects a plugin. Outside requests happen only after the owner acts: GitHub after connecting.
- Fixed on `wporg-prep`: the notes are this one file (#38); business wording and competitor names left the PRD, decisions and notes; `Plugin URI` is back now the repository is public; `package.json` ships in git exports too; readme links (#43), blank lines after headings (#40), tested up to 7.2; a Playground blueprint (#37); the dark-theme rules recorded (#41). Released as 0.6.2.
- Plugin Check on the zip's files: no errors or warnings once "Tested up to" was 7.2. PHPCS, 96 unit tests, JS lint and an unchanged build pass.
- Left open: older issues still hold business wording or competitor names (open #33, #36, #39; closed #15, #20, #24, #25, #26). What to do with them is Robin's call.

## 2026-12-03

- `readme.txt` and `README.md` link the blog post about the plugin, now live: https://nazmulrobin.com/blog/nhr-issue-reporter-report-plugin-issues-to-github/. The WordPress.org listing gets the line with the next release or `trunk` push.

## 2026-11-25

- 0.6.1: adopted the NHR UI contract (shared `--nhr-*` tokens with the old values as fallback, `nhr-app` class, `window.nhrUi.theme`, `nhr_admin_parent_menu`). The screen looks the same when nothing sets them.

## 2026-11-24

### Release on a tag

- The tag push now also makes the GitHub release (a second job in
  `deploy-on-pushing-a-new-tag.yml`), so a release is only `git tag` and
  `git push` of the tag. Robin's request, the same in every plugin.

## 2026-11-23

the Aurora redesign (0.4.0)

### Where things stood

0.3.0 was released on 2026-11-11. #15 (redesign with mockups), #16 (search
and filters) and #19 (WordPress.org) were open, with two issues since
moved to a private repository.

### What was done

- **Design** (#15): on the design canvas the first options reused the
  older plugins' shell and were rejected as basic; the owner chose
  **Aurora** from three premium looks, with its dark variant as dark mode. All screens were drawn in it, including the planned
  UAT widget and Inbox. The files are in `docs/design/`.
- The widget, annotation and Inbox are free in other plugins, so they come
  to this plugin.
- **0.4.0**: the app rebuilt in Aurora, light and dark: shell, New report,
  Sent and Settings, with the filters and search of #16 (not yet in the
  abilities). Checked in a browser on the dev site in light, dark and at
  390px wide, with sample reports and GitHub answered by a temporary
  `pre_http_request` filter that was removed afterwards.
- **WordPress.org**: 0.4.0 merged and released; the blog took it as
  1.33.3. Then prepared the submission: Plugin Check clean on the zip's
  files, the readme rewritten for the new screens, `admin/src` and
  `package.json` in the zip, icon, banners and six screenshots, Plugin
  Check on pull requests, and releases by hand as in Post Insights: a new
  tag deploys to WordPress.org, a push to `trunk` updates the listing.
  Security and performance were reviewed with nothing to fix.

- **0.4.1**: the site's name under "Report Issue" in the sidebar instead of
  "This site"; the banner's card centred; screenshots taken again.

### Left open

- `get-state` taking `state` and `search` (#16's last part).
- The UAT widget and Inbox, and type/severity labels (`.ai/PRD.md`,
  "Planned").
- Not drawn as built: steps as a reorderable list, screenshot annotation,
  Templates, ⌘K search.
- Submit the zip on WordPress.org, then set the `SVN_USERNAME` and
  `SVN_PASSWORD` secrets once it is approved.

### Later: the UAT direction

- The owner asked for a "Connect GitHub" button, a clearer token link, and a
  listing for UAT (button on every page including wp-admin, other trackers,
  multisite).
- Opened #24 (Connect GitHub by device flow, pre-filled token link), #25
  (Report button on every page and in the admin bar, markup, Inbox) and #26
  (reposition the listing once #25 ships), through the live plugin.
- "This site" under the title is the live 0.4.0; #23 (0.4.1) fixes it.

### Later: made public

- The repository was made public. Business notes were taken out of `.ai/PRD.md`, `.ai/DESIGN.md`,
  `docs/DECISIONS.md`, this note and `docs/design/README.md`; they are in the
  private repository, and #17 and #18 were moved there. Old commits still
  have the earlier wording.

### Later: 0.5.0, every free feature

- Built #24 (Connect GitHub by device flow with the "NHR Issue Reporter"
  OAuth App, client ID `Ov23liJiAf3ChO15S5pG`; the pre-filled token link),
  #25 (the widget on the site and in wp-admin, markup, captured details,
  the Inbox, kind and severity labels, extension points), #26 (readme:
  name, short description, tags, External services; new banner and seven
  screenshots), #20 (clear error, `repo` input) and #16's last part
  (`get-state` takes `state` and `search`).
- No tables: feedback is a private post type. The screenshot library is
  `html2canvas-pro`, loaded on the first click.
- Checked on the dev site with Playwright (light, dark, 390px), GitHub
  answered by a temporary `pre_http_request` mu-plugin, logins by cookies
  from WP-CLI (NHR Secure hides wp-login.php there). Found and fixed on the
  way: the text tool lost its box on the click that opened it; the default
  Inbox title cut words; link buttons took wp-admin's link colours.
- Opened #29: the client ID is public in the code; how to handle misuse.

### Later: WordPress.org check of 0.5.0

- `/wporg-ready` and `/wp-review full` on 0.5.0. Fixed: feedback lost
  backslashes and, for people without `unfiltered_html`, text in angle
  brackets (checked with an author on the dev site); `uninstall.php` now
  deletes the `nhrrob_issue_reporter_device_*` transients; readme has an
  Installation section; the Settings mockup no longer shows a feature that
  is not planned here.
- The owner tested 0.5.0 on staging; the repository is made public and the
  zip goes to WordPress.org.

### Later: 0.5.1

- #29 decided: keep the OAuth App for now; say what GitHub's approval page
  shows (Connect screen and FAQ); a GitHub App later.
- New filters `nhrrob_issue_reporter_can_send` and
  `nhrrob_issue_reporter_feedback_row`, with tests (`tests/WidgetTest.php`).
- Also in 0.5.1: `nhrrob_issue_reporter_targets` (a `route` per target) and
  `nhrrob_issue_reporter_issue_state` (state of a row with `tracker`), and the
  Report form and Inbox accept routed targets without a GitHub token. Tests
  for routes, routed sends and tracker state.

## 2026-11-10

2026-11-10 and 11: version 0.3.0

### Where things stood

Version 0.2.0 was released on 2026-11-01. Seven issues were open; four of them
(#9, #11, #12, #13) were found that day, by reporting other bugs through the
plugin's abilities on the live blog.

### What was done

All seven, in one pull request as 0.3.0, one commit per issue:

- #11: report and comment text is sent as typed, angle brackets included.
- #9: the similar-issue search uses the title's meaningful words joined with
  OR and ranks by shared words. Checked against GitHub's search first: OR
  keeps the `repo:` and `is:open` qualifiers.
- #6: themes, must-use plugins and other repositories can be reported to; a
  new repository is checked with GitHub when saved.
- #4: the Sent tab filters by repository, with counts; `get-state` takes `repo`.
- #12: comments from the form, the Sent tab and the `comment-on-issue` ability.
- #5: screenshots, uploaded to the media library on send, behind a tick.
- #13: `docs/DECISIONS.md`.

### Left open

- No "Report issue" link on Appearance → Themes: that screen is drawn by
  JavaScript and has no PHP filter for its links. Themes are in the form.
- The blog requires `^0.2`, which does not take 0.3.0. Updating it means
  changing the constraint to `^0.3` in the blog's `composer.json`.
