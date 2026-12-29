# Website for [AuthPass - Password Manager](https://authpass.app/)

As deployed at https://authpass.app/ based on [DC2F](https://github.com/dc2f/dc2f.kt).

## Local development

Install JDK 25, Node.js 20.9 or newer, and npm. From the repository root, run

```bash
npm ci
npm run build
./dc2f.sh serve
```

The server watches `web/content` for changes. Restart it after editing the
Kotlin types or theme in `src/main/kotlin/app/authpass/website`. Run
`npm run build` after changing `web/src` to refresh the bundled JavaScript.

`serve` can keep old styles after you change a file that `main.scss` includes,
because dc2f only looks at the size of `main.scss`. Stop it and delete
`.dc2f/cache` then. The production build does this by itself.

## Choosing the dc2f version

The default build resolves dc2f from Maven Central. The core library and
[dc2f-common](https://github.com/dc2f/dc2f-common) are pinned separately in
`build.gradle.kts` so they can receive independent patches. The common library
brings in the matching `dc2f-edit-api`. To check the resolved versions, run

```bash
./gradlew dependencyInsight --configuration runtimeClasspath --dependency com.dc2f
```

To develop against local sources, check out `../dc2f.kt`, `../dc2f-common`
and `../dc2f-edit-api` alongside this repository and opt in for that command.

```bash
GRADLE_ARGS=-PuseLocalDc2f=true ./dc2f.sh serve
GRADLE_ARGS=-PuseLocalDc2f=true npm test
```

## Build and verify the production site

```bash
npm ci
npm test
```

`npm test` rebuilds the JavaScript, generates `public/` in production mode
and runs the Gradle tests against that output. The tests check the editable
schema, sitemap, internal links, canonical URLs, asset integrity and old
addresses. Commit the rebuilt `src/main/resources/theme/script/main.js`
when it changes. CI checks it against the webpack output.

Run `DRY_RUN=1 _tools/build_and_deploy.sh` to exercise the same build and
checks as deployment without syncing files or purging the cache.

## Design and version numbers

The theme is in `WebsiteTheme.kt` and `src/main/resources/theme`. Icons and the
logo come from `theme/icons.svg`. The pages Home, Download and Help are Pebble
templates (`@body.peb`) in `web/content`; everything else is Markdown.

Version numbers and dates on the download page come from `releases` in
`web/content/_index.yml`. Compare them with the stores after each release and
change `releasesChecked`. Texts that say which version a feature needs are in
the Download and Help pages.

What works on which platform is in `web/content/@features.features/_index.yml`. The
features page and the storage table on the download page both read it. Check it against the
app for each release, then set `version` and `checked`.

Markdown links use folder names (`/articles/release-1-9-13`). Pebble pages use
public addresses (`/articles/authpass-1-9-13/`). An address that was public once
belongs in `src/test/resources/addresses.txt` and has to keep working. Use
`renderPathAliases` when a page moves.

## Release history and drafts

The deployment script refreshes the marked section of
`web/content/110.docs.folder/release-history.content/@body.md` before rendering.
It uses public GitHub release dates and the app's `authpass/CHANGELOG.md` on
main. Store-only releases need a confirmed date, listing and platform in
`_tools/release-history.mjs`. Unreleased changelog sections are skipped.
The older summaries below the marker are edited by hand.

Run `node _tools/release-history.mjs` to refresh separately. Set
`AUTHPASS_CHANGELOG` to a local changelog path to preview edits. Review and
commit changes to the generated Markdown to keep local builds current when
GitHub is unavailable. Ordinary `npm test` uses that checked-in copy.

An article with `draft: true` in its `_index.yml` can be committed and stays out
of the production build. Preview it with `DC2F_DRAFTS=true ./dc2f.sh serve`.
See the [2.0.0 publication plan](publication-2.0.0.md) for all five posts,
release checks and instructions for publishing one at a time.

Keep other unpublished articles in the ignored `drafts/` directory. To publish,
set the article date and move its folder into `web/content/100.articles.blog/`
with the next numeric prefix.

## Website statistics

The production bundle in `web/src/analytics.ts` sends cookieless page views
to Matomo site 6 on stats.codeux.dev. It runs only on the public origin.
A canonical path identifies the landing page. Page titles group views into
Home, Installation, Documentation, Release history, News, Legal and Other.
Use `?mtm_campaign=newsletter` for example. Only newsletter, github, forum,
release, social, mastodon and reddit are accepted from mtm_campaign,
utm_campaign or utm_source, in that order. Other query values are discarded.

In Events, category is the intent (store, install, download, launch or community),
action is the destination and name is the source page category. Count these
as clicks. A GitHub release click does not confirm an installation. Web vault
launch clicks are measured here only. Keep site 2 for the native app.

Run `npm test` to exercise the compiled bundle with a simulated browser and
check the generated pages. Never send test events to the production property.

## Preview at https://authpass-new.codeux.design/

```bash
_tools/deploy_preview.sh
```

By default this uploads the tested production build without drafts. Use
`_tools/deploy_preview.sh --drafts` to include draft articles on the protected
preview. It still tests production first, then runs `./gradlew renderDraftPreview`
in a separate directory and uploads `build/draft-preview/public/`. Production
always uses `public/`. Run the default command again to remove the drafts
from the preview. The preview needs a password and stays out of search engines.
Forum comments and statistics only work on authpass.app.

## Deploying to https://authpass.app/

```bash
_tools/build_and_deploy.sh
```
