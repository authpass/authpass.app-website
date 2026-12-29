With a passkey, you sign in without a password. When a website asks for one, AuthPass asks whether you want to use a passkey from your vault. The private key stays in AuthPass. Neither the browser nor the website gets to see it.

<!--more-->

!!! note "Coming to Chrome on Windows and Linux"
    These steps need AuthPass 2.0.0 and extension 0.8.0 or later. The [current store release](/download/#dl-chrome) can fill passwords. Wait for 0.8.0 before trying passkeys.

{{render content=node.embed.figures.hero /}}

On a Mac, [turn on AutoFill for Safari and other apps](/docs/mac-autofill/). On your phone, see the [Android](/docs/passkeys/) or [iPhone and iPad](/docs/iphone-autofill/) guide.

## What you need

* Windows 11, or a 64-bit Linux PC (x86)
* AuthPass 2.0.0 or later, and version 0.8.0 or later of the [extension from the Chrome Web Store](https://chromewebstore.google.com/detail/authpass-password-manager/ihihmaghjcnhlgihikkiopeikigoicli). Chrome updates it by itself.
* Chrome connected to AuthPass. If it isn’t yet, follow the guide for [Windows](/docs/chrome-extension-windows/) or [Linux](/docs/install/linux-installation/#fill-logins-in-chrome).

## 1. Allow the website

AuthPass only offers passkeys on websites where it may show its button in login fields. If you chose **Show on all websites** when you connected Chrome, you’re done.

Otherwise, right-click the AuthPass icon in Chrome’s toolbar and choose **Options**. Turn on **On all websites**, or add single websites below it.

## 2. Create a passkey

1. Sign in to the website and look for passkeys in its security settings.
2. Choose to create a passkey. AuthPass opens and shows which website asks, and for which account.
3. Check the address and click **Use AuthPass**. If you’d rather keep the passkey in Chrome, on your phone or on a security key, click **Save it somewhere else**.
4. If Chrome can use several vaults, choose one.
5. Confirm with Windows Hello or, on Linux, the password of your computer.

{{render content=node.embed.figures.created /}}

{{render content=node.embed.figures.vaults /}}

AuthPass adds a new entry with the website and your account name. Don’t close or reload the page until your vault is saved.

Keep another way to sign in, such as a password or recovery codes. Without your vault, you can’t use the passkeys in it.

## 3. Sign in

Choose to sign in with a passkey on the website. AuthPass opens. Check the address and click **Use AuthPass**.

{{render content=node.embed.figures.signin /}}

If you have several accounts there, AuthPass asks which passkey you want to use.

{{render content=node.embed.figures.choose /}}

Then confirm with Windows Hello or, on Linux, the password of your computer. That’s all: the website signs you in.

## On Linux

AuthPass looks almost the same on Linux:

{{render content=node.embed.figures.linux /}}

Instead of Windows Hello, your desktop asks for the password of your computer. This is the password you log in with, not the master password of your vault.

{{render content=node.embed.figures.password /}}

On Wayland, AuthPass can’t come to the front by itself. GNOME shows a notification, and KDE highlights AuthPass in the panel. Click there.

## Why can’t I use AuthPass passkeys in Firefox on Linux?

Before AuthPass creates a passkey or signs you in, it checks that the website allows the current page to request that action. With its default settings, Firefox doesn’t give extensions a reliable way to check this. AuthPass won’t handle the request without that check.

Mozilla is tracking a way for Firefox to ask the Linux desktop for passkeys in [Firefox bug 1983767](https://bugzilla.mozilla.org/show_bug.cgi?id=1983767).

## Use a passkey from somewhere else

Click **Use another passkey**. Chrome then asks as usual, for example for a passkey on your phone or a security key.

If you never want AuthPass to ask on a website, click **Always use Chrome on this website**. To undo that, open the **Options** of the extension. The website is in the list under **Passkeys**.

Some websites suggest passkeys while you type your username. Those suggestions come from Chrome and don’t include the ones in AuthPass. Look for a button to sign in with a passkey instead.

## If something goes wrong

**AuthPass doesn’t open**\
Check that AuthPass is running and that the website is allowed (step 1). Reload the page after you change that. If AuthPass isn’t running or is busy with another request, Chrome takes over.

**“AuthPass has no passkey for this website in the vaults that Chrome can use.”**\
The passkey may be in another vault. Under **Settings → AutoFill** in AuthPass you choose which vaults Chrome can use. If the passkey is on your phone or in Chrome, click **Use another passkey**.

**“AuthPass already has a passkey for this account.”**\
Use that one to sign in. If the website doesn’t know it any more, remove it from its entry, save, and create a new one.

**“The new passkey is saved, but the website didn’t get it.”**\
The page was closed or reloaded too early. Create the passkey again on the same website within ten minutes, and AuthPass uses the one it saved.

**“The passkey of … wasn’t created on this website.”**\
Some passkeys work on several addresses of the same company, such as `accounts.example.com` and `shop.example.com`. Compare the two addresses AuthPass shows, and only continue if you trust the website.

Still stuck? [Ask in the forum](https://forum.authpass.app/c/user-help/5). Please don’t post passwords or vault files.
