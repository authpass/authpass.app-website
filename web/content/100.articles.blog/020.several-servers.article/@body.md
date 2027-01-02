Your own logins are on your Nextcloud at home. The ones you share with your
team are on a server at work. Until now, AuthPass could only be signed in to
one of them. From version 2.0.1, you can use both.

<!--more-->

## Add your second server

Open **Settings → Storage accounts** and choose **Add an account**, then
**WebDAV or Nextcloud**. Enter the address, your username and an app
password, and choose the vault.

Each vault knows which server it belongs to, and AuthPass saves it there.
You can have both vaults open at once and search them together. It also works
with two accounts on the same server.

{{render content=node.embed.figures.accounts /}}

The new page shows where you are signed in and which vaults are there. If one
needs you to sign in again, it is at the top with a button for that. Until you
do, your vaults open with the copies on your device.

## Your server has a new address?

A new domain used to mean adding every vault again. Now you choose the
server, then **Change** next to its address. AuthPass looks for each vault in
the same folder at the new address, and only saves there after it found the
same vault. If one is missing, you keep the copy on your device.

## Sign out without losing anything

When you sign out of a server, AuthPass asks what should happen to its
vaults. Keep them in the list, or remove them from this device. Nothing is
deleted on the server. If you have changes that aren’t saved yet, AuthPass
asks you to save them first.

{{render content=node.embed.figures.signout /}}

Your Google Drive, OneDrive or Dropbox account is on the same page. AuthPass
still works with one account of each.

[Connect your Nextcloud, step by step](/docs/store-passwords-nextcloud)

## Thank you

Several of you [asked for this on GitHub](https://github.com/authpass/authpass/issues/243).
If something doesn’t work with your server, [tell us in the forum](https://forum.authpass.app/c/user-help/5).
Please leave out its address and your username.
