Suppose you keep two vaults on your iPhone. One holds your personal logins.
The other is shared with your team. You want both in AuthPass, but you only
want personal accounts to appear when you tap a login field in Safari.
Here’s how to set that up in AuthPass 2.0.0.

<!--more-->

## Choose your vaults

Open the personal vault in AuthPass. Go to **Settings → Vaults**, open its
details and check that **AutoFill** is on. Open the work vault’s details
and turn **AutoFill** off there. You can still look up a work login in
AuthPass when you need one.

AutoFill needs the KDBX 4 vault format. If AuthPass offers to upgrade an
older file, make a backup first and check that the other apps you use with
that vault can open KDBX 4.

## Tell your device to use AuthPass

Open the **Settings** app on your iPhone or iPad. The name of the page
depends on your system version.

* **iOS or iPadOS 18 and later** — open **General → AutoFill & Passwords**.
* **iOS or iPadOS 17** — open **Passwords → Password Options**.

Enable filling for passwords and passkeys, then choose **AuthPass** as a
provider. You can also search Settings for **AutoFill**.

## Try it in Safari

Visit a site you’ve saved in the personal vault. Tap the username field,
choose the matching login and confirm on your device. If several accounts
share a website, check the username before you sign in.

Can’t see the login? Open the personal vault again and compare the website
address in the entry with the one in Safari. Closing a vault in AuthPass
removes the encrypted copy that AutoFill uses. Reopen it to make those
logins available again.

## If the site offers a passkey

You can also save a passkey in AuthPass with Face ID or Touch ID. Once
you’ve created it, **reopen the vault in AuthPass** so the new passkey
gets written to the file you back up and sync.

[See the iPhone and iPad setup guide](/docs/iphone-autofill/) or
[set up Safari on your Mac](/docs/mac-autofill/).
