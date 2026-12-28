A passkey lets you sign in without a password. AuthPass keeps the private key in
your encrypted vault. The website only gets the matching public key, which
nobody can use to sign in.

<!--more-->

Each passkey only works for the website it was created for, so a fake login page
can’t use it.

You need AuthPass 1.10.0 on **Android 14 or later**, and a screen lock on your
phone. This page is about Android. Passkeys also work
[on iPhone and iPad](/docs/#h-iphone-passkeys) with iOS 17 or later,
[on a Mac](/docs/#h-mac-passkeys) with Touch ID, and
[in Chrome on Windows and Linux](/docs/passkeys-desktop).

## 1. Turn on passkeys

1. In AuthPass, open **Settings → AutoFill**.
2. Tap **Passkeys**. Android’s settings open.
3. Turn on **AuthPass Autofill**, then go back.

Before AuthPass 2.0.0, you find this under **Preferences** in the **⋮** menu.

**Brave needs one more step.** Otherwise it doesn’t offer AuthPass when you create
a passkey. In Brave’s settings, tap **Autofill and passwords**, then **Autofill
services**. Select **Autofill using another service** and restart Brave.

**Fewer taps later:** choose AuthPass as your preferred service in Android. To do
that, switch on **Use AuthPass for Android autofill** on the same page and
pick **AuthPass Autofill**. Android then uses it for passkeys and for
[filling logins](/docs/android-autofill). If the switch is already on, tap
**Passkeys** and check that AuthPass is shown as the preferred service.

{{render content=node.embed.figures.preferred /}}

You can also keep another password manager as the preferred one. Passkeys still
work, but creating one takes a few more taps.

**To skip Google’s password manager in Chrome,** open Chrome’s settings and tap
**Autofill and passwords**, then **Autofill services**. Select **Autofill using another service** and restart Chrome. Chrome then also
fills logins from your preferred service instead of Google’s password manager.

## 2. Create a passkey

1. Sign in to the website and look for passkeys in its security settings.
2. Choose to create a passkey. If Chrome shows Google’s password manager first,
   don’t tap **Continue**, because that saves the passkey in your Google account.
   Tap **More options** instead.
3. Check that **AuthPass** is shown and tap **Create**.
4. Unlock your vault, or confirm with your fingerprint or screen lock. If
   several vaults are open, AuthPass asks **Save passkey in**. Pick one you
   back up.

The pictures show a test website.

{{render content=node.embed.figures.google /}}

{{render content=node.embed.figures.create /}}

Firefox, Edge and Samsung Internet don’t show Google’s password manager first, so
there is no **More options** step.

**If another password manager is shown,** such as Samsung Pass, don’t tap
**Create** yet:

1. Tap **Save another way** and pick **AuthPass**.
2. Android may ask whether to use AuthPass for all your sign-in information. You
   can tap **Use once**.
3. Check that **AuthPass** is shown now and tap **Create**.

{{render content=node.embed.figures.another /}}

The names of these buttons can differ on other phones.

AuthPass adds a new entry with the website and your account name. The website is
told about the passkey only after your vault is saved. If the vault is in
the cloud, you need a connection for that.

Keep another way to sign in, such as a password or recovery codes. Without your
vault, you can’t use the passkeys in it. Keep a backup.

## 3. Sign in

Choose to sign in with a passkey on the website. If your vault is locked,
choose **Unlock AuthPass** first. Then pick your account, tap **Sign in** and
confirm with your fingerprint or screen lock if you’re asked.

{{render content=node.embed.figures.signin /}}

## Several accounts on one website

Each account has its own passkey, and each passkey has its own entry. When you
sign in, Android lists them all and you pick one. AuthPass keeps one passkey per
account and refuses to create a second one.

## See or remove a passkey

Open an entry with a passkey to see its website and account name. Tap the row to
read more about it. Changing the entry’s website or username doesn’t change the
passkey.

{{render content=node.embed.figures.entry /}}

To remove it, tap the trash icon next to it, confirm and save the entry. Before
you do, make sure you can sign in another way. Remove the passkey in your account
settings on the website too, because AuthPass can’t do that for you.

Your vault may keep the old version of the entry, including the passkey, in
the entry’s history.

## If something goes wrong

* **AuthPass isn’t offered.** In Chrome, look under **More options** first. In
  Brave, check **Autofill using another service** (step 1). Then check
  **Passkeys** under **Settings → AutoFill** in AuthPass and update your browser. A few websites
  ask for a type of passkey that AuthPass can’t create.
* **“AuthPass couldn’t verify that this app may use passkeys for this site.”** In
  a browser, this means AuthPass doesn’t know the browser. Try Chrome. In an app,
  AuthPass asks the website whether the app belongs to it. Check your connection.
  If it still fails, sign in to the website in your browser.
* **“None of the open vaults can store a new passkey.”** Save your changes in
  AuthPass first. Also check that the vault isn’t read-only and that its
  **AutoFill** switch is on.
* **“Your vault already has a passkey for this account.”** Use that one. If
  the website doesn’t know it, remove it from the entry and try again.
* **“This passkey is incomplete, damaged or not supported.”** AuthPass can’t use
  the passkey in this entry. If another app created it, try signing in there
  before you remove it.

## Passkeys from KeePassXC

AuthPass stores passkeys in the same entry fields as KeePassXC, so a vault
with passkeys from KeePassXC can be used in AuthPass too.

Questions? Ask on the [forum](https://forum.authpass.app/c/user-help/5). Please
leave out passwords and vault files.
