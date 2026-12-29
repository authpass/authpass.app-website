Your browser remembers a few logins. Your password manager has the rest.
What happens if they disagree? AuthPass 2.0.0 lets you compare the two
before you change a password in your vault.

<!--more-->

## Choose the shortest route

Already have a KeePass or KeePassXC file? Choose **Open an existing vault**
in AuthPass. That keeps your attachments, passkeys and history together.

For Chrome, Firefox, Apple Passwords, Bitwarden, LastPass, 1Password or
Proton Pass, export your logins as a CSV file on the device where you’ll
import them. [Find the export steps for your app](/docs/import-passwords).

!!! warning "Anyone with the CSV can read your passwords"
    Keep the file out of email and shared folders. Import it on the device
    where you saved it, then delete it and empty the trash. If you also
    want your logins on your phone, sync the encrypted vault.

## Try it with an existing vault

Open **Settings → Vaults**, choose your vault’s details, then select
**Import passwords from another app** under **Manage**. Choose the CSV
file. Here’s what you’ll see.

<figure>
<video controls playsinline preload="none" width="1440" height="1080" poster="/video/import-passwords.jpg" aria-label="Importing passwords into an open vault, 35 seconds without sound"><source src="/video/import-passwords.mp4" type="video/mp4"></video>
<figcaption><h4>Importing into a vault you already have (35 seconds, no sound).</h4></figcaption>
</figure>

Suppose your browser and your vault both have a login for the same website
and username. AuthPass matches them. If the passwords differ, the file
can’t tell you which one is newer, so AuthPass leaves that change unchecked.
Open the comparison and select the change only if the browser has the
password you want.

{{render content=node.embed.figures.compare /}}

New logins and extra details such as notes are already selected. Review
those too, then choose **Import**. Importing the same logins again won’t
give you a second copy.

**Starting with an empty vault?** Choose **Import passwords from another
app** while creating the vault. Check the preview and choose **Continue**
to set your master password.

## Before you retire your old app

Try a few logins and check your one-time codes. Some exports leave those
out. Passkeys and attachments don’t travel in the CSV, so keep access to
your old app until you’ve accounted for them. Delete the CSV after use.

AuthPass can export a CSV too, using Bitwarden’s column names. Keep the
original vault as your backup so you can recover everything the CSV leaves out.

[Read how to import and export, step by step](/docs/import-passwords)

## Thank you

A contributor, 01000001x01001110x01010011x01001000, wrote the
[first version of the import](https://github.com/authpass/authpass/pull/410) and showed
us what was needed.

We tested the import with made-up logins from Firefox, KeePass and KeePassXC, and with
published sample files of other apps. If something from your app doesn’t arrive as it
should, [tell us in the forum](https://forum.authpass.app/c/user-help/5). Please describe it in words and don’t post the file, because it has your passwords.
