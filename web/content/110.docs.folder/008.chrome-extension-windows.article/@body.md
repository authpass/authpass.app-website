Click into a login field in Chrome, choose the login in AuthPass, and it fills the form. Your passwords stay in AuthPass until you choose one.

<!--more-->

## What you need

* Windows 11 (64-bit) with [Windows Hello](https://support.microsoft.com/windows/configure-windows-hello-dae28983-8242-bb2a-d3d1-87c9d265a5f0) set up, for example with a PIN
* Google Chrome, installed for all users
* AuthPass for Windows, version 1.10.0 or later: [download the installer](https://data.authpass.app/data/artifacts/AuthPass-setup-latest.exe). The version from the Microsoft Store can’t connect to Chrome yet.

The installer is a beta of AuthPass 2.0.0, so keep a copy of your vault. It isn’t signed yet, so Windows shows a warning. Choose **More info**, then **Run anyway**.

## 1. Open the Chrome settings in AuthPass

Open your vault in AuthPass. Then choose **Settings**, and **AutoFill**. Before AuthPass 2.0.0, this screen is called **Preferences** and opens from the **⋮** menu. The pictures here still show that version.

{{render content=node.embed.figures.connect/}}

If you don’t have the extension yet, [add it from the Chrome Web Store](https://chromewebstore.google.com/detail/authpass-password-manager/ihihmaghjcnhlgihikkiopeikigoicli).

## 2. Pair Chrome

Click **Pair Chrome** in AuthPass. Chrome opens the AuthPass page. Click **Compare codes** there within 90 seconds.

{{render content=node.embed.figures.chromeCode/}}

AuthPass now shows a code too. **Only continue if both codes are the same.**

{{render content=node.embed.figures.compare/}}

1. Select the vaults Chrome may use.
2. Choose how often Windows Hello should ask before a login is filled. **Every 15 minutes** is a good start.
3. Click **Codes match · Pair** and confirm with Windows Hello.

## 3. Choose where the button appears

Chrome now asks whether to show AuthPass in login fields.

{{render content=node.embed.figures.question/}}

* **Show on all websites** adds a small AuthPass button to empty login fields. Chrome asks you to let AuthPass read and change your data on all websites, because it has to look for login fields there. Click **Allow**.
* **Not now** leaves websites alone. You can still click AuthPass in Chrome’s toolbar.

You can change this later. Right-click the AuthPass icon in the toolbar and choose **Options**.

## Fill a login

Open a sign-in page and click the AuthPass button in the login field. You can also click AuthPass in the toolbar or press **Ctrl+Shift+Y**.

{{render content=node.embed.figures.button/}}

AuthPass shows the logins saved for this website. Check the address at the top, then choose one.

{{render content=node.embed.figures.choose/}}

The login is filled in, and you decide when to sign in. If nothing is saved for the website yet, search all your logins or choose **New login**.

## Try it with a test login

1. In AuthPass, add an entry with the website `https://web.authpass.app/autofill-test.html`, the user name `sam@example.invalid` and a made-up password. Save it and keep your vault open.
2. Open the [test page](https://web.authpass.app/autofill-test.html) and click AuthPass in Chrome’s toolbar.
3. Choose the login in AuthPass. Both fields are filled, and nothing is sent.

## After restarting AuthPass

Chrome access is locked after each start. Fill a login as usual. AuthPass then asks you to unlock it with Windows Hello. If your vault is closed, it leads you there first.

{{render content=node.embed.figures.unlock/}}

## Change or remove the connection

Go back to **Settings → AutoFill** in AuthPass.

{{render content=node.embed.figures.paired/}}

* **Lock Chrome access** stops filling until you unlock it again.
* **Disconnect Chrome** ends the connection.

The same page shows which vaults Chrome may use. You can add or remove them there without pairing again.

Before you uninstall AuthPass or move the portable version, choose **Disconnect Chrome**, then **Remove registration**.

## If something doesn’t work

**“Pairing took too long”**\
Click **Pair Chrome** again, then **Compare codes** in Chrome within 90 seconds.

**“This version of the AuthPass extension can’t pair with AuthPass any more”**\
You probably installed the extension by hand. [Move to the Chrome Web Store version](../chrome-extension-manual#move-to-the-chrome-web-store-version), which Chrome keeps up to date.

**Chrome says “Update required”**\
Your AuthPass is older than the extension. [Install the newest version](https://data.authpass.app/data/artifacts/AuthPass-setup-latest.exe), then pair again.

**AuthPass can’t open Chrome**\
It needs Chrome installed for all users, in `C:\Program Files`. Install Chrome again as an administrator.

**Windows Hello is unavailable**\
Set up a PIN in **Windows Settings → Accounts → Sign-in options**, then restart AuthPass.

**The code is different**\
Click **Cancel** in AuthPass and pair again.

**“Chrome is set up for another copy of AuthPass”**\
You may have both an installed and a portable AuthPass. Choose **Register helper** to use this one.

Still stuck? [Ask in the forum](https://forum.authpass.app/c/user-help/5). Please don’t post passwords or pairing codes.
