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

In AuthPass, choose **Open an existing vault**, then **WebDAV or Nextcloud**, and enter:

* **URL:** the address you copied
* **Username:** your username on the server
* **Password:** the app password

{{render content=node.embed.figures.webdavSettings/}}

## 4. Open your vault

AuthPass now lists the folders and files on your server. Go to your vault, a file that ends with `.kdbx`, and tap it.

## Move a vault to your server

If your vault is still on your device:

1. Open the vault, then **Settings → Vaults**. Tap **Details of** followed by the vault’s name. Before AuthPass 2.0.0, tap the vault’s name in the **⋮** menu.
2. In the row **Path**, open the menu and choose **WebDAV**.
3. Connect as described above and pick a folder.

{{render content=node.embed.figures.kdbxStorage/}}

AuthPass copies the vault there and opens the copy. The old file stays on your device. Don’t keep using it, or you end up with two different vaults.

## Use more than one server

From AuthPass 2.0.1, you can stay signed in to several servers, for example your own and the one at work. Two accounts on the same server work, too.

1. Open **Settings → Storage accounts** and choose **Add an account**, then **WebDAV or Nextcloud** if it asks.
2. Enter the address, username and password as described above.
3. Choose a vault from the list of files, or go back if you only wanted to add the server.

Each vault remembers which server it belongs to, and AuthPass saves it there. Vaults from different servers can be open at the same time. AuthPass doesn’t keep two copies of the same vault open, though.

## If your server gets a new address

You don’t have to add your vaults again after your server moved to another domain or folder. From AuthPass 2.0.1:

1. Open **Settings → Storage accounts** and choose the server.
2. Next to **Address**, choose **Change**.
3. Enter the new address and your password, then choose **Check and change**.

AuthPass looks for each vault in the same folder at the new address. It only saves there after it found the same vault. Vaults you have open are checked right away, the others the next time you open them.

**A vault isn’t there?** AuthPass keeps the copy on your device and says so above your logins. Put the file into the same folder on the new server and choose **Try again** there. If it is in another folder, open it from the list of files on the new server.

Until AuthPass has found the vault, don’t remove it from the list: the copy on your device may be the only current one.

## Sign in again or sign out

Once AuthPass notices that your server no longer accepts the password, for example because you removed the app password, it lists the server first under **Settings → Storage accounts**. Choose **Sign in** and enter the new one. Until then, your vaults still open with the copies on your device.

To sign out, choose the server on the same page, then **Sign out**. AuthPass asks what should happen to your vaults:

* **Keep them in the list:** they still open with the copies on this device. To save changes, sign in again.
* **Remove them from the list:** AuthPass closes them and deletes the copies on this device. Nothing is deleted on your server.

If a vault has changes that aren’t saved yet, AuthPass asks you to save them first.

## If something goes wrong

* **AuthPass can’t sign in.** Check that the address ends with your username, and that you used the app password.
* **You don’t see your vault.** Check in the browser that the file is in the same account.
* **You changed the vault on two devices.** AuthPass merges the changes when it saves.

Still stuck? [Ask in the forum](https://forum.authpass.app/c/user-help/5) or [write to us](/docs/contact/).
