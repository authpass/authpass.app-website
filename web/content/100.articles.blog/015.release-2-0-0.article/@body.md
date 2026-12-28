AuthPass is now there when you sign in: in Safari, in Chrome and in your apps, with your
password or a passkey. Version 2.0.0 also protects your vault better, helps you get
started and has a new look on every device.

<!--more-->

!!! warning "Did you sign in to Google Drive in AuthPass?"
    On Android, iPhone, iPad and Mac, AuthPass then asks you to choose your vault in
    Google Drive once more. Your vault stays where it is. From now on, AuthPass only asks
    for the vaults you choose, no longer for all your files. On Windows and Linux, Google
    Drive works again.

## There when you sign in

* **Mac:** AuthPass fills logins in Safari and other apps, with Touch ID. You need macOS 14
  or later, and an older vault has to be upgraded once.
* **Chrome:** the [AuthPass extension](/docs/chrome-autofill) fills logins and one-time
  codes (TOTP) on Windows 11, on Macs with Apple silicon and macOS 15, and now on Linux too. On
  Windows it needs AuthPass from the installer, not from the Microsoft Store. The guide
  says what else you need.
* **Android:** your logins are right at the login field, on Android 12 or later. For an app
  or website you trust, AuthPass can fill a login without asking each time.
* **iPhone and iPad:** AuthPass fills passwords in Safari and other apps as before, and now
  signs you in with passkeys too.
* **Passkeys:** sign in without a password. AuthPass keeps your
  [passkeys](/docs/passkeys) in your vault. They work on Android 14 or later, and now also
  on iPhone and iPad with iOS 17 or later, on Macs with Touch ID, and in Chrome on
  Windows 11 and Linux. Creating one on a Mac needs macOS 15.

## Safer

* **A master password you can remember.** AuthPass suggests five random words for a new
  vault. They are hard to guess and easy to type.
* **More work for attackers.** Each guess at the master password of a new vault takes far
  more work than before. For a vault you already have, you can change this under
  **Settings → Vaults → Details of** your vault.
* **Weak passwords.** The same page shows which passwords are easy to guess or used more
  than once. The generator can now also make passwords from random words.
* **Safer saving.** On Android and Mac, AuthPass can restore your last save if it was
  interrupted and the file is damaged.

## Easier

An entry now opens for reading, and one tap copies what you need. On phones, you can
also swipe an entry in the list to copy its username or password. Mark the logins you use
most as favorites. Search shows the best results first and also looks in your notes.

{{render content=node.embed.figures.entry /}}

**New to AuthPass?** It leads you to your first login, to AutoFill and to a second place for
your vault, for example [AuthPass Cloud](/docs/authpass-cloud).

**Coming from another app?** [Import your logins](/docs/import-passwords) from Bitwarden,
LastPass, 1Password, Chrome, Firefox and others. AuthPass shows what is new before anything
changes. You can also export your vault, so you’re free to leave again.

What used to be called a database is now a **vault**. Only the word is new. Your file stays
the same, and other apps for KeePass files can still open it.

## Get the update

The [download page](/download) shows which version each store has. The update may reach
your devices on different days.

There is much more in the [release history](/docs/release-history). If something doesn’t
work as you expect, tell us on the [forum](https://forum.authpass.app/). Please leave out
passwords and vault files.
