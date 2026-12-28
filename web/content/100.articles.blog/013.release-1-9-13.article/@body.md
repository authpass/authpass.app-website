You change a password on your phone while your laptop still has the old one.
What happens when both devices save? AuthPass 1.9.13 keeps a copy of the
conflicting edit in the entry’s history. The update is available on
[Google Play](https://play.google.com/store/apps/details?id=design.codeux.authpass).

<!--more-->

## When two devices edit the same entry

Say you change a password on your phone while offline. Later, you update the
same entry on your laptop. When you reconnect, the newer edit may win the
[merge](/articles/kdbx-conflict-merging). AuthPass now keeps the other local
edit in the entry’s history. You can inspect the older version in a KeePass
client that can display entry history.

Reloading a database also keeps unsaved changes marked as unsaved. And a slow
response from cloud storage can no longer replace the database you have open
with an older copy after you’ve tried to save.

## What if a save gets interrupted?

For local files that support safe replacement, AuthPass writes the new database
before replacing the old one. If the write stops partway through, the previous
file is still there. On Android, the way a file is saved depends on the storage
provider you picked when you opened it.

## What “Repair now” does

You might see a warning that two copies of an entry share the same internal ID.
This can keep the database from syncing correctly. Two logins with the same
name are fine. It’s the shared ID that matters.

Choose **Repair now** to keep the most recently changed copy and move the others
into that entry’s history. AuthPass then saves the repaired database.

## A few more changes

* **Save As** keeps Quick Unlock working when you move a database.
* **Split screen** keeps your database open while you switch between AuthPass and another app.
* **New one-time passwords (TOTP)** use the standard KeePass format so other compatible apps can read them. Your existing codes still work.

It’s been a while since we wrote about [AuthPass Cloud](/articles/sync-passwords-across-devices).
Since then we’ve added desktop search shortcuts, more ways to
[install AuthPass on Linux](/docs/install/linux-installation) and a way to
[import codes from Google Authenticator](/articles/google-authenticator).

See the [release history](/docs/release-history) for the changes in between.
If something behaves differently with your storage provider, please tell us
[on the forum](https://forum.authpass.app/) which provider and Android version
you use. Please leave out passwords and database files.
