The easiest way is to [add AuthPass from the Chrome Web Store](https://chromewebstore.google.com/detail/authpass-password-manager/ihihmaghjcnhlgihikkiopeikigoicli). Did you install it by hand earlier? [Move to the store version](#move-to-the-chrome-web-store-version), and Chrome keeps it up to date.

<!--more-->

## Move to the Chrome Web Store version

1. In AuthPass, open **Settings → AutoFill** and choose **Disconnect Chrome**.
2. Open `chrome://extensions`, remove the AuthPass extension and turn off **Developer mode**, unless you need it for another extension.
3. [Add AuthPass from the Chrome Web Store](https://chromewebstore.google.com/detail/authpass-password-manager/ihihmaghjcnhlgihikkiopeikigoicli).
4. Pair Chrome again.

## Install it by hand

If you can’t use the store, you can download the extension and load it in Chrome yourself. Chrome doesn’t update this copy. AuthPass tells you when it’s out of date.

1. [Download the extension](https://github.com/authpass/authpass/releases/download/chrome-extension-0.6.0/authpass-autofill-chrome-0.6.0-manual.zip) from the [AuthPass releases on GitHub](https://github.com/authpass/authpass/releases/tag/chrome-extension-0.6.0).
2. Extract the ZIP into a folder that you keep, for example `AuthPass Chrome extension` in your documents. Chrome loads the extension from there each time it starts.
3. In Chrome, enter `chrome://extensions` in the address bar.
4. Turn on **Developer mode** at the top right.
5. Click **Load unpacked** and select the folder you extracted. It’s the one that contains `manifest.json`.
6. Check that the ID of the extension is `ihihmaghjcnhlgihikkiopeikigoicli`.

Chrome opens the AuthPass page. To see AuthPass in the toolbar, click the puzzle piece and then the pin next to AuthPass.

Now connect it: [Fill logins in Chrome on Windows](../chrome-extension-windows). On a Mac the steps are the same, except that AuthPass asks once for a folder and uses Touch ID, Apple Watch or your Mac password.

!!! warning "Only download it from here"
    Developer mode lets Chrome load any extension from your computer. Only load extensions you trust. Chrome may remind you of this from time to time.

## Update it

1. Download the current version with the link above. Right now that’s 0.6.0, even if AuthPass 2.0.0 says it’s out of date.
2. Replace the files in your folder with the new ones.
3. Open `chrome://extensions` and click the round arrow on the AuthPass extension.

Your connection to AuthPass stays.

!!! note "Update AuthPass too"
    Extension 0.6.0 pairs only with the newest AuthPass, and the newest AuthPass pairs only with extension 0.6.0 or later. If you tried an earlier test version, update both: [download AuthPass for Windows](https://data.authpass.app/data/artifacts/AuthPass-setup-latest.exe). A Chrome that’s already paired stays connected.
