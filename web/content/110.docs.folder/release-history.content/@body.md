These dates cover published releases. Availability varies by platform. [Check your store](/download/#all-downloads) or [see what changes in the 2.0.0 beta](/docs/whats-new-2/).

Read about [safer saves in 1.9.13](/articles/release-1-9-13) or learn how to [import Google Authenticator codes](/articles/google-authenticator).

<!-- Start of generated notes. -->

## AuthPass 1.10.0

2026-12-25 · [Google Play](https://play.google.com/store/apps/details?id=design.codeux.authpass)

26 December 2026 · [iPhone and iPad](https://apps.apple.com/app/id1479297675)

Changes on Android

* AutoFill: pick a login right at the login field. Android 12 or later.
* Create and use passkeys. Android 14 or later.
* Locks after 5 idle minutes or when the screen turns off. Android 12 or later.
* Fix saves that could overwrite changes made elsewhere in local and WebDAV files.
* Upgrading to KDBX 4 offers a copy first and checks the result.
* Fix files lost when using Save As with Google Drive.
* Turn off usage statistics in Preferences.
* Scrollbars can be dragged again.

## AuthPass 1.9.14

2026-12-21 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.14)

* android — AutoFill checks which app or browser is requesting a password and asks before filling an unverified destination.
* Discard entry edits without changing the saved entry. Renaming a protected field keeps its value hidden.
* Refresh cached vaults without losing drafts. If an entry is deleted elsewhere, you can still copy your edits.
* Fix password generator character selection and copying one-time codes after editing an entry.
* macos — Requires macOS 13 Ventura or later on Intel and Apple silicon.

## AuthPass 1.9.13

2026-12-20 · [Google Play](https://play.google.com/store/apps/details?id=design.codeux.authpass)

* Safer local saves and cloud sync, including recovery from interrupted writes.
* Repair duplicate entries and keep unsaved edits when reloading.
* Keep Quick Unlock after Save As and use the standard KeePass format for new one-time passwords.
* Fix WebDAV connections, password editing, and attachment refresh.
* Recover Quick Unlock after a restore, keep vaults open in split screen, and improve saves to picked files.

<!-- End of generated notes. Earlier releases have edited summaries. -->

## AuthPass 1.9.11

2024-02-04 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.11)

Google Drive connections now use Google Sign-In. This release also updated translations.

## AuthPass 1.9.10

2024-01-31 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.10)

This update restored WebDAV support and fixed the dark mode background of the Android AutoFill popup.

## AuthPass 1.9.9

2023-09-02 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.9)

You can [import a time-based code from Google Authenticator](/articles/google-authenticator)
by scanning an export QR code. This release also fixed screenshot blocking on Android
and raised the minimum macOS version to 10.14.

## AuthPass 1.9.7

2022-06-29 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.7)

AuthPass gained [Flatpak and Debian packages](/docs/install/linux-installation)
on Linux and a system menu on macOS. Dropbox connections now request a long-lived refresh token.

## AuthPass 1.9.6

2022-06-13 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.6)

This update restored Android AutoFill after an issue in 1.9.5.

## AuthPass 1.9.5

2022-06-09 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.5)

AuthPass moved to Flutter 3.0 and gained updated translations.

## AuthPass 1.9.4

2021-09-12 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.4)

You can choose which fields to search. On desktop, press **Ctrl+Alt+F** to open
search and **Ctrl+T** to copy a time-based code. AuthPass Cloud also gained
an option to store attachments outside the database file.

## AuthPass 1.9.3

2021-08-28 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.3)

You can remove files from the recent files list. This release also improved sign-in to AuthPass Cloud.

## AuthPass 1.9.2

2021-08-17 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.2)

AuthPass Cloud added database sharing with an option for read-only access.
You can also change the master password of a database.

## AuthPass 1.9.1

2021-08-08 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.1)

[AuthPass Cloud](/articles/sync-passwords-across-devices) introduced
online storage for password databases.

## AuthPass 1.9.0

2021-08-01 · [GitHub](https://github.com/authpass/authpass/releases/tag/v1.9.0)

AuthPass can [merge conflicting changes](/articles/kdbx-conflict-merging)
when saving a database to cloud storage. You can also permanently delete groups and entries.

[Earlier releases on GitHub](https://github.com/authpass/authpass/releases)
