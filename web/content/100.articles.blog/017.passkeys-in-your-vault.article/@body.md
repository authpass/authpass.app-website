More and more websites offer a passkey instead of a password. Phones and browsers like to
keep it in the account of Google or Apple. With AuthPass, it goes into your own vault, on
Android and on the Mac.

<!--more-->

## What a passkey does for you

You don’t type anything. You unlock your vault or confirm with your fingerprint or screen
lock, and you’re signed in.

* **A fake login page can’t use it.** A passkey only works on the website it was created
  for.
* **A leak at the website can’t give it away.** The website only gets a public key, which
  nobody can use to sign in.

{{render content=node.embed.figures.signin /}}

## Why keep it in a vault?

Your passkeys are encrypted together with your passwords, in one file that belongs to you.
You decide where it’s stored and how it’s backed up. Open the same vault on your Android
phone and on your Mac, and your passkeys work on both.

AuthPass stores them the same way as KeePassXC, so they aren’t tied to one app.

## What you need

* **Android:** AuthPass 2.0.0 and Android 14 or later, with a screen lock.
* **Mac:** AuthPass 2.0.0 and Touch ID. Signing in works on macOS 14 or later, creating a
  passkey on macOS 15 or later. A vault in an older format has to be upgraded to KDBX 4
  first, which you can do under **Settings → Vaults → Details of** your vault.

On iPhone, iPad, Windows and Linux, AuthPass can’t use passkeys yet. We’d like to add them
but don’t have a date.

## Create your first one

1. Turn on passkeys. On Android, open **Settings → AutoFill** and tap **Passkeys**. On a
   Mac, open **Settings → AutoFill** and click **Turn on** under **Safari and other apps**.
2. Sign in to a website and look for passkeys in its security settings.
3. Create the passkey and check that **AuthPass** is shown before you confirm. On a Mac,
   your vault has to be open in AuthPass for that.

On Android, Chrome may offer Google’s password manager first. The
[passkey guide](/docs/passkeys) shows how to pick AuthPass instead.

## Keep a second way to sign in

Without your vault, you can’t use the passkeys in it. So keep a password or recovery codes
for the website, and a backup of your vault.

Websites and devices handle passkeys differently. If one doesn’t work, tell us on the
[forum](https://forum.authpass.app/) which website, browser and device you used, and the
version of Android or macOS. Please leave out passwords and vault files.
