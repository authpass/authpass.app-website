Tap a login field in an app or browser, choose AuthPass, and it fills your
username and password.

<!--more-->

These steps cover AuthPass 2.0.0 and 1.10.0 on Android 12 or later. AuthPass fills logins in
apps and in Chrome, Firefox and Brave. In our tests on a Galaxy A54, it didn’t
work in Edge and Samsung Internet. [Passkeys](/docs/passkeys) work in all five
browsers.

On Android 8 to 11, you only need step 1. Before AuthPass 2.0.0, the switch is
called **Enable autofill** there.
AuthPass opens when you choose **Autofill with AuthPass**, and you pick the login
there. The other settings on this page need Android 12.

## 1. Turn it on

1. In AuthPass, open **Settings → AutoFill**.
2. Switch on **Use AuthPass for Android autofill**.
3. Choose **AuthPass Autofill** in the Android settings that open, then go back.

Before AuthPass 2.0.0, you find all of this under **Preferences** in the **⋮** menu.

AuthPass then replaces the password manager you used for autofill before. On
Android 14 or later, it can also become your preferred service for
[passkeys](/docs/passkeys).

## 2. Allow it in Chrome

Chrome uses its own password manager until you change that.

1. In AuthPass, tap **Enable AutoFill in Chrome** on the same page.
2. Select **Autofill using another service**.
3. Restart Chrome.

**Brave** needs the same change, but AuthPass has no shortcut for it. In Brave’s
settings, tap **Autofill and passwords**, then **Autofill services**. Select
**Autofill using another service** and restart Brave. If AuthPass can’t check
Chrome’s setting, you find it in the same place in Chrome.

**Firefox** only needs a restart after you choose AuthPass.

## 3. Fill a login

Tap the username or password field. Android shows one of these:

* **Search AuthPass** lets you find a login by title or username.
* **Unlock AuthPass** appears when your vaults are locked, or when you have to
  confirm again before filling.
* **A matching login** appears if you switch on suggestions, described below.

If you searched, or if you’re filling an app, AuthPass asks **Share this
login?** before it hands anything over. Check who gets it:

* **In an app,** compare **Saved for** with **Requesting app**. Apps are shown by
  their technical name, such as `com.example.app`.
* **In a browser,** compare **Saved for** with **Website reported by the app**.
  **Requesting app** is the browser itself.

If they belong together, tap **Share once**. If you don’t recognize the app or
the website, tap **Cancel**.

{{render content=node.embed.figures.search /}}

{{render content=node.embed.figures.confirm /}}

AuthPass fills usernames and passwords. On Android 12 or later, AuthPass 2.0.0
can also offer to save a new login. To enter a one-time code (TOTP), copy it from AuthPass.

## See matching logins right away

Switch on **Show matching accounts** under **Settings → AutoFill**. Android then shows
up to two matching logins below the field, with the title and a shortened username.
This is off at first, because anyone looking at your screen can see them.

{{render content=node.embed.figures.suggestions /}}

**On websites,** the entry’s website has to start with `https://` and have
exactly the same host name. An entry for `https://example.com` isn’t suggested
on `https://www.example.com`. You can still find it with **Search AuthPass**.

**In apps,** AuthPass suggests a login once you’ve linked it to the app:

1. Choose **Search AuthPass** and pick the login.
2. Tick **Remember this app for this login**.
3. Tap **Share and remember**.

The link is saved in the entry, so it syncs with your vault. AuthPass still
asks before each fill in an app.

## Choose how often you unlock

Two settings under **Settings → Security and privacy** decide this:

* **Reuse unlocked vaults for autofill** is how long you can fill without
  unlocking again after you leave AuthPass. It starts at 1 minute. You can choose
  30 seconds, 5 minutes or **Ask every time**.
* **Lock AuthPass after inactivity** starts at 5 minutes. Turning off the screen
  always locks your vaults.

## Leave a vault out

In AuthPass, open **Settings → Vaults**. Tap **Details of** followed by the
name of your vault, and switch off **AutoFill**. Its logins and [passkeys](/docs/passkeys) are then no longer
offered.

## If something goes wrong

* **Nothing appears in Chrome or Brave.** Check **Autofill using another service**
  in the browser’s settings again and restart the browser.
* **Nothing appears in Edge or Samsung Internet.** Samsung Internet didn’t ask
  AuthPass for logins in our tests, and Edge didn’t keep the setting for another
  service. Use Chrome, Firefox or Brave, or copy the password from AuthPass.
* **Nothing appears in any app.** Open **Settings → AutoFill** in AuthPass and check that
  **Use AuthPass for Android autofill** is still on.
* **Nothing appears on one website or in one app.** AuthPass stays out of
  websites without `https://`, web pages shown inside an app, and forms for
  signing up or changing a password. If a website asks for the username first,
  type it and go on to the password. Some login forms don’t tell Android which
  fields they use. Copy the password from AuthPass there.
* **Your login isn’t suggested.** Check that **Show matching accounts** is on and
  compare the entry’s website with the address in the browser. Very long titles
  and titles with `@`, `/` or `\` aren’t suggested either. **Search AuthPass**
  still finds them.
* **“Remember this app” is missing.** It’s only for apps, not for websites. Open
  the vault in AuthPass and save any changes, then choose **Search AuthPass**
  again. AuthPass can’t add the link to a read-only vault.

Still stuck? Ask on the [forum](https://forum.authpass.app/c/user-help/5) and
include your phone, Android version and the app or browser. Please leave out
passwords and vault files.
