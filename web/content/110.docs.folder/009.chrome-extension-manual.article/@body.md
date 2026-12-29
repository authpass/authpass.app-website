The easiest way is to [add AuthPass from the Chrome Web Store](https://chromewebstore.google.com/detail/authpass-password-manager/ihihmaghjcnhlgihikkiopeikigoicli). Did you install it by hand earlier? [Move to the store version](#move-to-the-chrome-web-store-version), and Chrome keeps it up to date.

<!--more-->

## Move to the Chrome Web Store version

1. In AuthPass, open **Settings → AutoFill** and choose **Disconnect Chrome**.
2. Open `chrome://extensions`, remove the AuthPass extension and turn off **Developer mode**, unless you need it for another extension.
3. [Add AuthPass from the Chrome Web Store](https://chromewebstore.google.com/detail/authpass-password-manager/ihihmaghjcnhlgihikkiopeikigoicli).
4. Pair Chrome again.

## Install it by hand

For AuthPass 2.0.0, wait for the **0.8.0 or later** manual package. An older ZIP may trigger an update warning. If you only need login filling, use the [Chrome Web Store version](/download/#dl-chrome).

1. Check [AuthPass releases on GitHub](https://github.com/authpass/authpass/releases) for a compatible Chrome extension release. Download its manual ZIP only when the required version is available.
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

1. Check the version under `chrome://extensions`. If AuthPass asks for an update, get the matching manual ZIP from GitHub or switch to the store version.
2. Replace the files in your folder with the new ones.
3. Open `chrome://extensions` and click the round arrow on the AuthPass extension.

Your connection to AuthPass stays.

For [passkeys on Windows and Linux](/docs/passkeys-desktop/), check both the app and the extension version.
