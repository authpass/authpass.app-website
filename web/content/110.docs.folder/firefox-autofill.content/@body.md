**Firefox support is in beta.** Mozilla is reviewing the AuthPass for Firefox add-on. Wait for the official link here before installing it. If you already have a test build, use a separate Firefox profile and a vault with made-up logins.

## What you need

Use **Firefox 162 or later** in a regular window. In AuthPass, open **Settings → AutoFill** and look for **Firefox**. If it’s missing, check for a [desktop beta](/docs/beta-testing/) with Firefox support. AuthPass 1.10.0 and the first three 2.0.0 betas can’t pair with Firefox.

On Mac and Windows, look for **AuthPass 2.0.0-beta.4** (build **3210**) or later. TestFlight and the Microsoft Store may take time to offer the update to testers. Linux packages are released separately.

- **Mac** — Use Firefox from Mozilla on an Apple silicon Mac with macOS 15 or later.
- **Windows** — Install Firefox for all users in `C:\Program Files\Mozilla Firefox` and set up Windows Hello. Use the x64 AuthPass installer, portable version or a Microsoft Store build with Firefox support on Windows 11. If you use the Store version, open AuthPass once after each update so Firefox can find it.
- **Linux** — Use an x64 AuthPass tarball or Debian package that lists Firefox in AutoFill. You need a working keyring, polkit and Mozilla’s Firefox installed by an administrator in `/opt/firefox`. Snap, Flatpak and other Firefox locations are unsupported.

## Pair Firefox

1. Open a vault in AuthPass. In **Settings → AutoFill**, select **Firefox** and choose **Pair browser**. You can connect one browser profile at a time.
2. On a Mac, if asked, select or create the folder `~/Library/Application Support/Mozilla/NativeMessagingHosts`. This lets Firefox contact AuthPass.
3. In Firefox, open the AuthPass add-on’s settings and click **Compare codes** within 90 seconds. If time runs out, start again in AuthPass.

<figure>
<svg role="img" aria-label="The Connect to AuthPass screen in Firefox. Compare codes is the blue button to the left of Check connection." viewBox="11 8 552 275" width="552" height="275" overflow="hidden" style="display:block;max-width:100%;height:auto;border-radius:12px">
<image href="/images/firefox/compare.png" width="974" height="294"/>
</svg>
<figcaption><h4>Click <strong>Compare codes</strong> to see a code in Firefox and another in AuthPass.</h4></figcaption>
</figure>

**Check the codes in both windows.** If they differ, cancel. If they match, select the vaults Firefox can use and confirm in AuthPass.

<figure>
<svg role="img" aria-label="The Firefox add-on shows Connected to AuthPass and Ready to fill above the Check connection button." viewBox="206 110 552 254" width="552" height="254" overflow="hidden" style="display:block;max-width:100%;height:auto;border-radius:12px">
<image href="/images/firefox/connected.png" width="1366" height="760"/>
</svg>
<figcaption><h4>When Firefox shows <strong>Ready to fill</strong>, you can close the setup tab.</h4></figcaption>
</figure>

## Fill a login

On an HTTPS sign-in page, click **AuthPass** in the Firefox extensions menu or toolbar. Check the site address in AuthPass before you choose a login. The page can read filled fields immediately. You decide when to submit.

<figure>
<svg role="img" aria-label="A sample sign-in form with the username filled in, the password masked and the Sign in button still available." viewBox="438 211 490 350" width="490" height="350" overflow="hidden" style="display:block;max-width:100%;height:auto;border-radius:12px">
<image href="/images/firefox/login.png" width="1366" height="713"/>
</svg>
<figcaption><h4>In this example, both fields are filled. Check the username before you click <strong>Sign in</strong>.</h4></figcaption>
</figure>

If the site asks for your password or a one-time code on a second page, click AuthPass again. For a new account, AuthPass can generate and save a password before filling it. If you leave the page, check the vault before trying again.

## If nothing happens

Keep the sign-in tab open and visible. Open embedded forms on the site’s own sign-in page. Split code boxes and private windows are unsupported. If you switched tabs or reloaded, click AuthPass again.

To stop sharing access, disconnect the browser in **Settings → AutoFill** in AuthPass. Removing the add-on alone leaves the pairing in the app.

## What about passkeys?

The add-on leaves passkeys to Firefox. It cannot reliably check whether the current page allows a passkey request. A [Mozilla engineer explains the limits of Firefox extensions](https://bugzilla.mozilla.org/show_bug.cgi?id=2067055#c8). See [passkeys on desktop](/docs/passkeys-desktop/) for options through your operating system.
