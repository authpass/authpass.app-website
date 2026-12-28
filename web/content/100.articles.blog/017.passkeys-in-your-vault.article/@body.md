More and more websites offer a passkey instead of a password. Phones and browsers like to
keep it in the account of Google or Apple. With AuthPass, it goes into your own vault, on
Android, iPhone, iPad and Mac.

<!--more-->

## What a passkey does for you

You don’t type anything. You unlock your vault or confirm with your fingerprint, face or
screen lock, and you’re signed in.

* **A fake login page can’t use it.** A passkey only works on the website it was created
  for.
* **A leak at the website can’t give it away.** The website only gets a public key, which
  nobody can use to sign in.

{{render content=node.embed.figures.signin /}}

## Why keep it in a vault?

Your passkeys are encrypted together with your passwords, in one file that belongs to you.
You decide where it’s stored and how it’s backed up. Open the same vault on your phone
and on your Mac, and your passkeys work on both.

AuthPass stores them the same way as KeePassXC, so they aren’t tied to one app.

## What you need

You need AuthPass 2.0.0. On Android, passkeys already work with 1.10.0.

* **Android:** Android 14 or later, with a screen lock.
* **iPhone and iPad:** iOS 17 or later, with Face ID or Touch ID.
* **Mac:** Touch ID. Signing in works on macOS 14 or later, creating a passkey on macOS 15
  or later.
* **Windows 11 and Linux:** Chrome with the AuthPass extension. The
  [guide for computers](/docs/passkeys-desktop) says what else you need.

On iPhone, iPad and Mac, a vault in an older format has to be upgraded to KDBX 4 first. You
can do that under **Settings → Vaults → Details of** your vault.

## Create your first one

1. Turn on passkeys:
    * **Android:** in AuthPass, open **Settings → AutoFill** and tap **Passkeys**. Then turn
      on **AuthPass Autofill** in Android’s settings.
    * **iPhone and iPad:** open your vault in AuthPass once. Then open the **Settings** app of
      your device, go to **General → AutoFill & Passwords** and turn on **AuthPass**.
    * **Mac:** in AuthPass, open **Settings → AutoFill** and click **Turn on** under **Safari
      and other apps**.
    * **Windows and Linux:** [connect Chrome to AuthPass](/docs/chrome-autofill).
2. Sign in to a website and look for passkeys in its security settings.
3. Create the passkey and check that **AuthPass** is shown before you confirm. On a
   computer, your vault has to be open in AuthPass for that.

!!! hint "On iPhone and iPad, open AuthPass afterwards"
    A new passkey works on that device at once. It’s added to your vault when you next open
    the vault in AuthPass. Only then is it on your other devices and in your backups.

On Android, Chrome may offer Google’s password manager first. The
[passkey guide](/docs/passkeys) shows how to pick AuthPass instead.

## Keep a second way to sign in

Without your vault, you can’t use the passkeys in it. So keep a password or recovery codes
for the website, and a backup of your vault.

Websites and devices handle passkeys differently. If one doesn’t work, tell us on the
[forum](https://forum.authpass.app/) which website, browser and device you used, and the
version of Android, iOS or macOS. Please leave out passwords and vault files.
