This guide follows AuthPass 2.0.0 beta. Already have a KeePass file? Choose **Open an existing vault**, select the `.kdbx` file and enter your master password. If you also use a key file, choose it under **Key file**.

## Install AuthPass

[Choose your devices on the download page](/download/). It shows where to get AuthPass for each of them, and how to set them up together.

## Create your vault

1. Open AuthPass and choose **Create a vault**.

{{render content=node.embed.figures.setup /}}

2. AuthPass suggests five random words as your master password. They are easy to remember and hard to guess. Write them on paper, then tap **I wrote them down**.
3. Type the words once and create the vault.

Would you rather choose the password yourself? Tap **I’d rather use my own** and enter it twice.

{{render content=node.embed.figures.create /}}

!!! warning "Write your master password down"
    Nobody can restore it, and that includes us. Keep a copy on paper in a safe place.

## Choose where to keep it

After you create the vault, AuthPass asks **Where do you want to keep your vault?**

* Choose **Only this phone** or **Only this computer** to keep it here. Make a separate backup before relying on it.
* Choose **AuthPass Cloud** to use it on your other devices. Enter your email address and leave AuthPass open. Follow the link or enter the code from the email, then return to AuthPass and check that the vault finished saving.
* Choose **another cloud** for storage such as Google Drive or WebDAV. Choose a folder you can also access on your other device.

On the second device, open the existing vault from the same storage. Use the master password you wrote down.

## Save your first login

1. Open **Your first login** from the setup card. If the card is gone, choose **New entry** instead.
2. Enter the website address, your username or email and the password you already use there. AuthPass matches the address when you ask it to fill a login.
3. Choose **Save**. Use **Show all fields** if you need the full entry form.

{{render content=node.embed.figures.entry /}}

To practise, use a test account with invented details. When **Let AuthPass type it for you** opens, follow the prompts, return to AuthPass and try filling the login. Check that the right account appears before submitting anything.

## Let AuthPass fill your logins

Choose the guide for your device:

* [Android](/docs/android-autofill/)
* [iPhone and iPad](/docs/iphone-autofill/)
* [Mac](/docs/mac-autofill/)
* [Chrome on Windows](/docs/chrome-extension-windows/)
* [Chrome on Linux](/docs/install/linux-installation/#fill-logins-in-chrome), from version 2.0.0

Everywhere else, you can copy the username and password from AuthPass.

## Keep a second copy

If your vault is only on your phone and you lose the phone, the vault is gone too. Keep it in [AuthPass Cloud](/docs/authpass-cloud/), Google Drive, Dropbox, OneDrive or on a WebDAV server. You can then [open it on your other devices](/docs/#h-sync) as well.

Your vault is encrypted before it leaves your device. Read [how AuthPass protects your passwords](/docs/security/).
