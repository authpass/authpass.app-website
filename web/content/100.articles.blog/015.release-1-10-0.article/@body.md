Your passkeys can now live in the same database as your passwords. AuthPass
1.10.0 creates them on Android and on the Mac, and signs you in with them. It also
fills passwords in Safari and other Mac apps, and filling a login on Android takes
fewer steps. The update is available on
[Google Play](https://play.google.com/store/apps/details?id=design.codeux.authpass)
and in the
[Mac App Store](https://apps.apple.com/app/authpass-password-manager/id1478552452?ls=1&mt=12&ct=website&at=11l8ru).

<!--more-->

## Passkeys in your own database

With a passkey, you don’t need a password for the website. You unlock your
database or confirm with your fingerprint or screen lock. A passkey only works on
the website it was created for, so a fake login page can’t use it.

AuthPass keeps your passkeys in your encrypted KeePass database. You decide where
that file is stored and how it’s backed up. AuthPass uses the same entry fields
as KeePassXC.

You can see which entries have a passkey, and remove one you no longer need.

* **Android:** you need Android 14 or later.
* **Mac:** you need Touch ID. Signing in works on macOS 14 or later, creating a
  passkey on macOS 15 or later.

We’d like to bring them to our other apps, but don’t have a date yet.

[Set up passkeys on Android](/docs/passkeys)

## Autofill in Safari and other Mac apps

Click a login field, pick your login and confirm with Touch ID. This also works while
AuthPass is locked or closed. For the next minute, AuthPass doesn’t ask again for
passwords. You can change that time, or have it ask every time.

You need Touch ID and macOS 14 or later. To set it up:

1. Open your database in AuthPass on the Mac.
2. In the preferences, turn on **AutoFill in Safari and other apps**.
3. If your database uses an older format than KDBX 4, upgrade it in the settings
   of the database.

If Safari asks for Touch ID as well, that comes from macOS. You can change it in
System Settings under **Touch ID & Password**.

## Autofill on Android, where you’re typing

Until now, autofill opened AuthPass so you could pick a login there. On Android
12 or later, you can now search your database right from the login field.

* **See your login straight away.** Switch on **Show matching accounts**, and up
  to two matching logins appear below the field. On websites, one tap fills them.
* **Link a login to an app.** Pick it once and AuthPass can suggest it next time.
  It still asks before sharing a login with an app.
* **Choose how often you unlock.** Set how long AuthPass may fill logins after you
  leave it, or have it ask every time.

[Set up Android autofill](/docs/android-autofill)

## Safer saves and upgrades

* **Changes made elsewhere are kept.** If a local file or a file on some WebDAV
  servers had changed since you opened it, saving could overwrite those changes.
  AuthPass now checks the file first and merges both versions.
* **Upgrade to KDBX 4 with a copy.** AuthPass offers to save a copy of your database
  first. It checks the upgraded database before saving it. Update AuthPass on your
  other devices before you upgrade, and make sure your other KeePass apps can open
  KDBX 4.
* **Your old password stays valid if a change fails.** If AuthPass can’t save your
  new master password, it goes back to the old one.
* **Save to Google Drive on Android.** Files saved there from the file picker could
  disappear. AuthPass now saves them in one step.

## AuthPass now locks by itself on Android

On Android 12 or later, AuthPass locks your databases after 5 minutes without use
and whenever the screen turns off. You may have to unlock more often than before.
You can change the 5 minutes in the preferences under **Lock AuthPass after
inactivity**.

## Also new

* You can turn off usage statistics in the preferences. The reports never include
  the contents of your database, filenames or error messages. The web app no
  longer has any analytics.
* Your database still opens if AuthPass can’t save its password for Quick Unlock.
  Quick Unlock also works on more Android devices.
* You can drag scrollbars again.

Earlier versions are in the [release history](/docs/release-history).

## Tell us how it goes

Passkeys are new, and websites and devices handle them differently. If one doesn’t
work, tell us on the [forum](https://forum.authpass.app/) which website, browser,
device and Android or macOS version you used. Please leave out passwords and database
files. And keep a second way to sign in to your accounts.
