Most password managers and browsers can save your logins as a CSV file. AuthPass
reads that file and puts them into your vault.

<!--more-->

You need AuthPass 2.0.0 or later.

<figure>
<video controls playsinline preload="none" width="1440" height="1080" poster="/video/import-passwords.jpg" aria-label="Importing passwords into an open vault, 35 seconds without sound"><source src="/video/import-passwords.mp4" type="video/mp4"></video>
<figcaption><h4>Importing into a vault you already have (35 seconds, no sound).</h4></figcaption>
</figure>

!!! warning "A CSV file is not encrypted"
    Anyone who gets the file can read your passwords. Don’t send it by email or
    keep it in a cloud folder. Delete it right after the import.

## 1. Export from your old app

Choose **CSV** if you’re asked for a format, and save the file on the device where
you use AuthPass. Each app explains how it works:

* [Bitwarden](https://bitwarden.com/help/export-your-data/)
* [LastPass](https://support.lastpass.com/help/export-your-passwords-and-secure-notes-lp040004)
* [1Password](https://support.1password.com/export/)
* [Proton Pass](https://proton.me/support/pass-export)
* [Apple Passwords](https://support.apple.com/guide/passwords/export-passwords-mchl35b12625/mac)
* [Chrome](https://support.google.com/chrome/answer/95606)
* [Firefox](https://support.mozilla.org/en-US/kb/export-login-data-firefox)

Some apps only export on a computer. Then import the file there and
<a href="/docs/#h-sync">sync the vault</a> to your phone, so that the file never has to
leave the computer.

Do you use KeePass or KeePassXC? Then you don’t need an export. AuthPass
opens the vault itself: choose **Open an existing vault**.

**Many other apps** work too. The first line of their file has to name the columns in
English, for example title, username, password, url and notes. AuthPass shows what it
found before it imports anything, so check that it looks right.

Don’t open and save the file in a spreadsheet first. That can change passwords which
look like a number or a formula.

## 2. Import the file

**Into a new vault:** when you create the vault, choose **Import passwords from another
app**, then your file. AuthPass shows what it found. Choose **Continue** and set your master
password.

**Into a vault you already have:**

1. Open **Settings → Vaults → Details of** your vault.
2. Under **Manage**, choose **Import passwords from another app**, then your file.
3. Look through the list. Nothing is changed yet.
4. Select what you want and choose **Import**.

{{render content=node.embed.figures.compare /}}

An entry with the same website and username is changed instead of added twice.
New entries and added details, such as a note, are already selected.

**Changed passwords are not selected,** because the file doesn’t say which password is
newer. Open the entry to compare, and select it if the one in the file is right. The
previous version stays in the entry’s history, unless your vault is set to keep none.

{{render content=node.embed.figures.details /}}

You can import the same file again. What is already there isn’t added a second time.

## 3. Check, then delete the file

A CSV file never has everything. Passkeys and attachments are missing, for example,
and some apps leave out more. Check a few logins in AuthPass before you delete
anything in your old app.

Then delete the CSV file and empty the trash.

## Export from AuthPass

You can leave again at any time. Your vault is a KDBX file, and other apps such as
KeePassXC open it with everything in it. For all others, AuthPass can save a CSV file.

<figure>
<video controls playsinline preload="none" width="1440" height="1080" poster="/video/export-passwords.jpg" aria-label="Exporting a vault as a CSV file, 16 seconds without sound"><source src="/video/export-passwords.mp4" type="video/mp4"></video>
<figcaption><h4>Exporting a vault (16 seconds, no sound).</h4></figcaption>
</figure>

1. Open **Settings → Vaults → Details of** your vault.
2. Under **Manage**, choose **Export as a CSV file**.
3. Enter your master password and choose **Export**. Pick a place for the file. In the
   web version, your browser downloads it.
4. Import the file into the other app, then delete it.

AuthPass uses the columns of Bitwarden’s CSV file. If the other app asks what kind of
file it is, choose **Bitwarden (csv)**. Some apps only take Bitwarden’s JSON file and
can’t read this one. Chrome and Firefox leave out folders, one-time codes (TOTP) and
other fields.

Attachments, passkeys, icons, dates, earlier versions and the recycle bin are not in
the file. Keep your vault until you have checked what is missing.

## If something goes wrong

* **“AuthPass doesn’t know the columns of this file.”** The first line has to name the
  columns in English, and one of them has to be “password”. Add that line in a text
  editor.
* **“AuthPass can’t read the row which starts in line …”** A quotation mark or separator
  is wrong there. AuthPass stops, because passwords could be cut off. Correct the row
  in a text editor, or export again. You also get this message for another format,
  such as JSON.
* **“This is not a CSV file AuthPass can read.”** The file isn’t plain text. Check that
  you chose CSV in your old app, and not an encrypted file or a ZIP file. If you saved
  it in a spreadsheet, export it again.
* **A one-time code doesn’t work.** AuthPass can’t make every kind of code. It keeps
  the others as a protected field of the entry, so nothing is lost.

Questions? Ask on the [forum](https://forum.authpass.app/c/user-help/5). Never post the
CSV file, because it has your passwords.
