import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const page = 'web/content/110.docs.folder/release-history.content/@body.md';
const repo = 'authpass/authpass';

// A changelog section can precede a store rollout. Add a store-only release
// here once its listing is live, with the platform whose notes may be shown.
const stores = [
  { version: '1.10.0', date: '2026-12-25', platform: 'android', source: 'Google Play',
    url: 'https://play.google.com/store/apps/details?id=design.codeux.authpass',
    also: '26 December 2026 · [iPhone and iPad](https://apps.apple.com/app/id1479297675)' },
  { version: '1.9.13', date: '2026-12-20', platform: 'android', source: 'Google Play',
    url: 'https://play.google.com/store/apps/details?id=design.codeux.authpass' },
];

function get(url) {
  try {
    return execFileSync('curl', ['-fsSL', '--max-time', '20', url], { encoding: 'utf8' });
  } catch {
    console.warn('Could not fetch ' + url + '. Using the checked-in release history.');
    process.exit(0);
  }
}

const releases = JSON.parse(get('https://api.github.com/repos/' + repo + '/releases?per_page=100'))
  .filter(r => !r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name))
  .filter(r => r.published_at.slice(0, 10) > '2024-02-04') // Archive ends at 1.9.11.
  .map(r => ({
    version: r.tag_name.slice(1),
    date: r.published_at.slice(0, 10),
    source: 'GitHub',
    url: 'https://github.com/' + repo + '/releases/tag/' + r.tag_name,
  }));

const changelog = process.env.AUTHPASS_CHANGELOG
  ? await readFile(process.env.AUTHPASS_CHANGELOG, 'utf8')
  : get('https://raw.githubusercontent.com/' + repo + '/main/authpass/CHANGELOG.md');
const sections = new Map();
for (const section of changelog.split(/^## /m)) {
  const match = /^(\d+\.\d+\.\d+)(?: - [\d-]+)?\r?\n/.exec(section);
  if (match) sections.set(match[1], section.slice(match[0].length));
}

function notes({ version, platform }) {
  const items = [];
  for (const line of (sections.get(version) || '').split(/\r?\n/)) {
    const match = /^\* (?:\[([a-z, ]+)\] )?(.+)$/.exec(line);
    if (!match) continue;
    const [, platforms, text] = match;
    if (platform && platforms && !platforms.split(/, */).includes(platform)) continue;

    // Only plain text from the app belongs in a dc2f Markdown page.
    const plain = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[&<>{}\[\]\\\x60*_]/g, c => '&#' + c.charCodeAt(0) + ';');
    if (plain) items.push('* ' + (platforms && !platform ? platforms + ' — ' : '') + plain);
  }
  if (!items.length) throw new Error('Missing release notes for ' + version);
  return items;
}

const current = await readFile(page, 'utf8');
const start = '<!-- Start of generated notes. -->';
const end = '<!-- End of generated notes. Earlier releases have edited summaries. -->';
const before = current.indexOf(start);
const after = current.indexOf(end);
if (before < 0 || after <= before) throw new Error('Missing release history markers');

const history = [];
const published = new Map([...releases, ...stores].map(r => [r.version, r]));
for (const release of [...published.values()].sort((a, b) => b.date.localeCompare(a.date))) {
  history.push('## AuthPass ' + release.version, '',
    release.date + ' · [' + release.source + '](' + release.url + ')', '',
    ...(release.also ? [release.also, '', 'Changes on Android', ''] : []), ...notes(release), '');
}
const output = current.slice(0, before + start.length) + '\n\n' + history.join('\n') + '\n' + current.slice(after);
if (output !== current) await writeFile(page, output);
