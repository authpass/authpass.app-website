Did you open an attachment in KeePassXC or another app and find a short text with a link to this page? Your file isn’t lost. AuthPass keeps it in AuthPass Cloud, and the vault only has a reference to it. Other apps can’t follow that, but AuthPass can.

<!--more-->

!!! warning "Keep that text to yourself"
    The part after the link contains the key to your file. Don’t post it in a forum or send it to anyone. Don’t change or remove it either, or AuthPass can’t open the file any more.

## Open the file

1. Open the vault in AuthPass. If you don’t have it on this device, [download it](/download/).
2. Open the entry, choose the attachment, then **Open**.
3. If AuthPass asks, sign in to AuthPass Cloud with your email address.

Before AuthPass 2.0.0, this only works while attachments in AuthPass Cloud are turned on in the settings of that device.

## Use the file in other apps too

An attachment can also be in the vault itself. Then every app that opens the vault can open the file, but the vault gets larger and takes longer to save.

1. In AuthPass, open the entry, choose the attachment, then **Save to device**.
2. Open **Settings → Vaults** and turn off **Keep new attachments in AuthPass Cloud**.
3. Add the saved file to the entry as a new attachment, and save the vault.
4. Check that the other app opens it. Then remove the old attachment from the entry. Also delete the file you saved in step 1, because it isn’t encrypted.

The switch only decides where new attachments go. The ones you already have stay where they are.

## Why AuthPass does this

Large files make a vault slow, because every change saves and uploads all of it again. In AuthPass Cloud, a file is separate and only loaded when you open it. AuthPass encrypts it on your device first, and the key stays in your vault, so we can’t see what is in it.

It’s off unless you turn it on, and only for vaults that are in AuthPass Cloud themselves.

## See or delete your files

From AuthPass 2.0.0, **Settings → AuthPass Cloud → Attachments** lists all your files there, and which entries they belong to. You can delete the ones you no longer need, and bring them back within 30 days.

If AuthPass says that an attachment is no longer in AuthPass Cloud, look at **Deleted** on that page first. Do you need help? [Ask in the forum](https://forum.authpass.app/) or [write to us](/docs/contact/), but without the text of the attachment.
