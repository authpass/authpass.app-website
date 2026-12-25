You can keep your vault on your own Nextcloud or ownCloud server and open it on all your devices. AuthPass connects to it through WebDAV, which both servers include. It works everywhere except in the web app.

The server only gets the encrypted vault. It can’t read your passwords.

## 1. Create an app password

AuthPass needs a password for your server. In Nextcloud, create one only for AuthPass. You can remove it later without changing your main password, and you need it if you use two-factor sign-in.

1. Sign in to Nextcloud in your browser.
2. Open your personal settings and choose **Security**.
3. At the bottom, enter a name such as `AuthPass` and create an app password.
4. Leave the page open. Nextcloud shows this password only once.

## 2. Find your WebDAV address

In Nextcloud, open **Files**, then **Files settings** at the bottom left. Copy the whole address shown under **WebDAV**. It looks like this:

```
https://cloud.example.com/remote.php/dav/files/sam/
```

`sam` is the username here. The address has to end with yours.

{{render content=node.embed.figures.webdavMobile/}}

The picture is from an older Nextcloud. Your settings can look different.

## 3. Connect AuthPass

In AuthPass, choose **Load from WebDAV** and enter:

* **URL:** the address you copied
* **Username:** your username on the server
* **Password:** the app password

{{render content=node.embed.figures.webdavSettings/}}

## 4. Open your vault

AuthPass now lists the folders and files on your server. Go to your vault, a file that ends with `.kdbx`, and tap it.

{{render content=node.embed.figures.webdavBrowser/}}

## Move a vault to your server

If your vault is still on your device:

1. Open the vault, then **Settings**. Near the end, tap **Details of** followed by the vault’s name. Before AuthPass 2.0.0, tap the vault’s name in the **⋮** menu.
2. In the row **Path**, open the menu and choose **WebDAV**.
3. Connect as described above and pick a folder.

{{render content=node.embed.figures.kdbxStorage/}}

AuthPass copies the vault there and opens the copy. The old file stays on your device. Don’t keep using it, or you end up with two different vaults.

## If something goes wrong

* **AuthPass can’t sign in.** Check that the address ends with your username, and that you used the app password.
* **You don’t see your vault.** Check in the browser that the file is in the same account.
* **You changed the vault on two devices.** AuthPass merges the changes when it saves.

Still stuck? [Ask in the forum](https://forum.authpass.app/c/user-help/5) or [write to us](/docs/contact/).
