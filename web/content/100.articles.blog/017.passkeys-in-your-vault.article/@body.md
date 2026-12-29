You made a passkey on your phone. Now you’re at your Mac and the same
website asks you to sign in. Where did the passkey go? If you chose
AuthPass when you created it, you can take it with you in your KeePass vault.

<!--more-->

## What goes in the vault?

When you create a passkey, the website gets a public key. AuthPass keeps
the matching private key in your encrypted vault. When you return, you
confirm on your device and AuthPass uses that private key to prove it’s
you. The passkey is tied to the site, so a lookalike address can’t use it.

{{render content=node.embed.figures.signin /}}

## Choose where to start

You need AuthPass 2.0.0. On Android, passkeys already work with 1.10.0.

* [Android](/docs/passkeys) needs Android 14 or later and a screen lock.
* [iPhone and iPad](/docs/iphone-autofill/) need iOS or iPadOS 17 or
  later and Face ID or Touch ID.
* [Mac](/docs/mac-autofill/) needs Touch ID. You can sign in on macOS 14
  or later and create a passkey on macOS 15 or later.
* [Chrome on Windows 11 and Linux](/docs/passkeys-desktop) needs the
  AuthPass extension **0.8.0 or later**. Check the [available version](/download/#dl-chrome)
  first. If you have 0.7.0, you can fill passwords and codes while you wait.

On iPhone, iPad and Mac, AutoFill needs KDBX 4. Before upgrading an older
vault, back it up and check that all your other KeePass apps support KDBX 4.

## Create one on your phone

1. Follow the setup guide above for your phone and open the vault you want to use.
2. Sign in to a familiar website. In its account settings, look for **Add a passkey**.
3. Check the website, account and provider. Choose **AuthPass** and confirm.
   If you’ve already saved a passkey with another provider, this creates a
   separate one on sites that allow several.

!!! hint "On iPhone and iPad, open AuthPass afterwards"
    A new passkey works on that device at once. Reopen the vault in AuthPass
    to write the passkey to the file before you sync or back it up.

On Android, Chrome may offer Google’s password manager first. The
[passkey guide](/docs/passkeys) shows how to pick AuthPass instead.

## Try it on your Mac

Sync the updated vault, then open it in AuthPass on your Mac. In Safari,
visit the same website, choose to sign in with a passkey and select the
account you used on the phone. Confirm with Touch ID.

If the passkey is missing, check that it appears in the vault on your
phone and that your Mac has the latest copy. Using the same filename on
two devices doesn’t keep those files in sync.

Without your vault, you can’t use the passkeys in it. So keep a password or recovery codes
for the website, and a backup of your vault.

Websites and devices handle passkeys differently. If one doesn’t work, tell us on the
[forum](https://forum.authpass.app/) which website, browser and device you used, and the
version of Android, iOS or macOS. Please leave out passwords and vault files.
