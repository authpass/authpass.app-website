Changing your password manager shouldn’t mean typing hundreds of logins again. From
version 2.0.0, AuthPass imports them from Bitwarden, LastPass, 1Password, Proton Pass,
Apple Passwords, Chrome, Firefox and others.

<!--more-->

<figure>
<video controls playsinline preload="none" width="1440" height="1080" poster="/video/import-passwords.jpg" aria-label="Importing passwords into an open vault, 35 seconds without sound"><source src="/video/import-passwords.mp4" type="video/mp4"></video>
<figcaption><h4>Importing into a vault you already have (35 seconds, no sound).</h4></figcaption>
</figure>

## Start with everything you have

Save your logins as a CSV file in your old app and choose that file when you create your
vault. Titles, usernames, passwords and notes come along, and so do folders and one-time
codes (TOTP) if they are in the file.

## Or add them to your vault

Maybe you already use AuthPass, but your browser still has a few logins of its own. You
can import those into the vault you have. AuthPass compares first:

* **New logins** are added.
* **Logins you already have** aren’t added twice.
* **A different password** is only replaced if you say so. The old one stays in the
  entry’s history, unless your vault is set to keep none.

{{render content=node.embed.figures.compare /}}

Nothing changes until you choose **Import**.

## You can leave again

Your passwords belong to you. So AuthPass can now also save a vault as a CSV file.
It uses the columns of Bitwarden’s CSV file, which other apps know too. AuthPass asks
for your master password first and tells you what such a file leaves out.

## Delete the file afterwards

A CSV file is not encrypted, so anyone who gets it can read your passwords. AuthPass
reminds you to delete it after the import and the export.

[Read how to import and export, step by step](/docs/import-passwords)

## Thank you

A contributor, 01000001x01001110x01010011x01001000, wrote the
[first version of the import](https://github.com/authpass/authpass/pull/410) and showed
us what was needed.

We tested the import with made-up logins from Firefox, KeePass and KeePassXC, and with
published sample files of other apps. If something from your app doesn’t arrive as it
should, [tell us in the forum](https://forum.authpass.app/c/user-help/5). Please describe it in words and don’t post the file, because it has your passwords.
