Tap a login field in an app or browser, choose AuthPass, and it fills your
username and password.

<!--more-->

This page describes AuthPass 1.10.0 on Android 12 or later. On Android 8 to 11,
AuthPass opens when you choose **Autofill with AuthPass**, and you pick the
login there.

## 1. Turn it on

1. In AuthPass, open the **⋮** menu and choose **Preferences**.
2. Switch on **Use AuthPass for Android autofill**.
3. Choose AuthPass in the Android settings that open, then go back.

## 2. Allow it in Chrome

Chrome uses its own password manager until you change that.

1. In the AuthPass preferences, tap **Enable AutoFill in Chrome**.
2. Select **Autofill using another service**.
3. Restart Chrome.

## 3. Fill a login

Tap the username or password field. Android shows one of these:

* **Search AuthPass** lets you find a login by title or username.
* **Unlock AuthPass** appears when AuthPass has no unlocked database to search.
* **A matching login** appears if you switch on suggestions, described below.

If you searched, or if you’re filling an app, AuthPass asks **Share this
login?** before it hands anything over. Compare **Saved for** with **Requesting
app**, then tap **Share once**. If you don’t recognize the app, tap **Cancel**.

{{render content=node.embed.figures.search /}}

{{render content=node.embed.figures.confirm /}}

AuthPass fills usernames and passwords. It doesn’t fill one-time codes, and it
doesn’t save new passwords you type into a form.

## See matching logins right away

Switch on **Show matching accounts** in the preferences. Android then shows up
to two matching logins below the field, with the title and a shortened username.
This is off at first, because anyone looking at your screen can see them.

{{render content=node.embed.figures.suggestions /}}

**On websites,** the entry’s website has to start with `https://` and have
exactly the same host name. An entry for `https://example.com` isn’t suggested
on `https://www.example.com`. You can still find it with **Search AuthPass**.

**In apps,** AuthPass suggests a login once you’ve linked it to the app:

1. Choose **Search AuthPass** and pick the login.
2. Tick **Remember this app for this login**.
3. Tap **Share and remember**.

The link is saved in the entry, so it syncs with your database. AuthPass still
asks before each fill in an app.

## Choose how often you unlock

Two settings in the preferences decide this:

* **Reuse unlocked vaults for autofill** is how long you can fill without
  unlocking again after you leave AuthPass. It starts at 1 minute. You can choose
  30 seconds, 5 minutes or **Ask every time**.
* **Lock AuthPass after inactivity** starts at 5 minutes. Turning off the screen
  always locks your databases.

## Leave a database out

Open the **⋮** menu, tap the name of the open database and switch off
**AutoFill**. Its logins and [passkeys](/docs/passkeys) are then no longer
offered.

## If something goes wrong

* **Nothing appears in Chrome.** Check **Autofill using another service** again
  and restart Chrome.
* **Nothing appears in any app.** Open the AuthPass preferences and check that
  **Use AuthPass for Android autofill** is still on. Some login forms don’t tell
  Android which fields they use. Copy the password from AuthPass there.
* **Your login isn’t suggested.** Check that **Show matching accounts** is on and
  compare the entry’s website with the address in the browser.
* **“Remember this app” is missing.** Open the database in AuthPass and save any
  changes, then try again. AuthPass can’t add the link to a read-only database.

Still stuck? Ask on the [forum](https://forum.authpass.app/c/user-help/5) and
include your phone, Android version and the app or browser. Please leave out
passwords and database files.
