Your passkeys can now live in the same database as your passwords. AuthPass
1.10.0 creates them on Android and signs you in with them. Filling a normal
login takes fewer steps too. The update is available on
[Google Play](https://play.google.com/store/apps/details?id=design.codeux.authpass).

<!--more-->

## Passkeys in your own database

With a passkey, you don’t need a password for the website. You unlock your
database or confirm with your fingerprint or screen lock. A passkey only works on
the website it was created for, so a fake login page can’t use it.

AuthPass keeps your passkeys in your encrypted KeePass database. You decide where
that file is stored and how it’s backed up. AuthPass uses the same entry fields
as KeePassXC.

You can see which entries have a passkey, and remove one you no longer need.

Passkeys need Android 14 or later. We’d like to bring them to our other apps, but
don’t have a date yet.

[Set up passkeys](/docs/passkeys)

## Autofill where you’re typing

Until now, autofill opened AuthPass so you could pick a login there. On Android
12 or later, you can now search your database right from the login field.

* **See your login straight away.** Switch on **Show matching accounts**, and up
  to two matching logins appear below the field. On websites, one tap fills them.
* **Link a login to an app.** Pick it once and AuthPass can suggest it next time.
  It still asks before sharing a login with an app.
* **Choose how often you unlock.** Set how long AuthPass may fill logins after you
  leave it, or have it ask every time.

[Set up Android autofill](/docs/android-autofill)

## AuthPass now locks by itself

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

The [release history](/docs/release-history) has the full list.

## Tell us how it goes

Passkeys are new, and websites and phones handle them differently. If one doesn’t
work, tell us on the [forum](https://forum.authpass.app/) which website, browser,
phone and Android version you used. Please leave out passwords and database
files. And keep a second way to sign in to your accounts.
