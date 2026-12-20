# NHR Issue Reporter

[![WordPress.org version](https://img.shields.io/wordpress/plugin/v/nhrrob-issue-reporter)](https://wordpress.org/plugins/nhrrob-issue-reporter/)
[![License: GPL v2 or later](https://img.shields.io/badge/license-GPL--2.0--or--later-blue)](https://www.gnu.org/licenses/gpl-2.0.html)

Client feedback and bug reports for WordPress. People you choose mark the problem on a screenshot, it waits in an Inbox in your dashboard, and you send it to GitHub as a clean issue when you decide to.

![The feedback widget: a marked-up screenshot of a page, with the description beside it](.wordpress-org/screenshot-1.png)

## What it does

- **Feedback widget:** a "Report an issue" item in the admin bar and a floating button on the site, for the roles you pick. Box, arrow, freehand, text and blur on the screenshot. Visitors never see it.
- **Context included:** the page, browser, window size and console errors. The reporter can switch each one off before sending.
- **Inbox in WordPress:** set the kind and severity, then send it on, mark it done or delete it. GitHub is optional.
- **Reports to GitHub:** to the repository of any plugin, theme or project, with a live preview, a check for similar open issues, and the WordPress, PHP, theme and plugin versions filled in.
- **Abilities for AI agents:** find, open and comment on issues through the WordPress Abilities API (WordPress 6.9 and later).

Feedback stays on your site, and the only outside service is GitHub, used when you act. `readme.txt` lists every request under "External services".

| Inbox | New report |
|---|---|
| ![The Inbox with a piece of feedback open](.wordpress-org/screenshot-2.png) | ![The report form with a live preview](.wordpress-org/screenshot-3.png) |

## Install

Search for **NHR Issue Reporter** under Plugins → Add New, or get it from [WordPress.org](https://wordpress.org/plugins/nhrrob-issue-reporter/). Then open **Tools → Report Issue → Settings** to connect GitHub and switch on the widget.

Needs WordPress 6.6 and PHP 7.4 or later.

## Develop

```
npm install && npm run build   # the React app, admin/src to admin/build
composer install               # PHPCS and PHPUnit
npm run lint
composer run phpcs
composer run test:unit
```

Run `composer install --no-dev` before committing anything under `vendor/`: the production autoloader is what's tracked. The hooks for developers are listed in `readme.txt`, the code layout and rules are in [CLAUDE.md](CLAUDE.md), and the reasons behind them in [docs/DECISIONS.md](docs/DECISIONS.md).

## Contributing

Want to help? Pick an issue labelled [`help wanted`](https://github.com/nhrrob/nhrrob-issue-reporter/labels/help%20wanted): those are checked and ready. Other issues are still ideas, so ask on the issue before you start. Pull requests go into `dev`.

Why it was built and how it is used: [the blog post](https://nazmulrobin.com/blog/nhr-issue-reporter-report-plugin-issues-to-github/).

## License

GPL-2.0-or-later.
