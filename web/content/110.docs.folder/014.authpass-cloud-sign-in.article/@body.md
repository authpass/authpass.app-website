Signing up and signing in are the same steps. You enter your email address, and AuthPass sends you a link and a code. If there is no account for your address yet, you get one. There is no password to choose.

<!--more-->

[What AuthPass Cloud is for](/docs/authpass-cloud/) has a page of its own.

## Sign up or sign in

1. On the first screen of AuthPass, choose **Open an existing vault**, even if you don’t have a vault yet. Then choose **AuthPass Cloud**. If you already use AuthPass, choose **Settings → AuthPass Cloud** instead, then **Sign in**.
2. Enter your email address and choose **Send the email**.

{{render content=node.embed.figures.address /}}

3. Open the email. If you read it on the same phone, tap **Sign in here**. AuthPass opens, and you are signed in. On a Mac, the button opens a page in your browser first. Choose **Open AuthPass on this device** there.

{{render content=node.embed.figures.email /}}

4. If you read it on another device, or if you use Windows, Linux or the web app, type the code from the email into AuthPass instead.

{{render content=node.embed.figures.code /}}

The link and the code work once, for 10 minutes.

!!! warning "Keep the code to yourself"
    If you pass the code on, somebody else can use it to sign in to your account. Nobody from AuthPass will ask you for it. If you get an email you didn’t ask for, ignore it, and nobody gets in.

If you came from the first screen and there is no vault in your account yet, AuthPass offers **Create a vault here**. Do you have a vault on your device already? [Move it to AuthPass Cloud](/articles/sync-passwords-across-devices/).

## On your second device

[Install AuthPass](/download/) there and follow the same steps, with the same email address. If you have one vault in AuthPass Cloud, it opens right away. If you have several, choose one.

Then AuthPass asks for your **master password**. That is the password of your vault, and signing in doesn’t replace it. We don’t know it, so we can’t reset it.

Your other devices stay signed in. You also get an email about each new device. If you don’t know the device, that email has a link to sign it out.

## If something goes wrong

**No email arrives.** Wait a few minutes and look into the spam folder. Check that the address in AuthPass is right, letter by letter. Then choose **Send it again**. If it’s wrong, choose **Another address**.

**The link opens a page in your browser.** The page shows the code. Type it into AuthPass on the device where you want to sign in. On a phone or a Mac, the page also has a button to open AuthPass.

**The code doesn’t work any more.** It’s older than 10 minutes, was used already, or was typed wrong too often. Ask for a new email, and use the newest one you have.

**AuthPass says that no email can go out right now.** There were too many emails today. AuthPass shows when you can try again. Vaults which are already on your device still open.

**AuthPass says “There is no vault here”.** You’re signed in, but this account has no vault. Did you use another email address before? Then choose **Use another address**.

**You can’t open your email any more.** If another device is still signed in, [change the address](#change-the-address) there. If none is, ask your email provider to help you back into your mailbox. We have no other way to tell that it’s you. A vault which is on one of your devices still opens there with the master password, so save a copy of it somewhere else.

## Your account

You find it under **Settings → AuthPass Cloud**.

{{render content=node.embed.figures.account /}}

### See your devices

**Devices** lists where you are signed in. Choose one to sign it out. If it was lost or stolen, also tick the box for that. As soon as the device is online, it then asks for the master password instead of a fingerprint or face.

Signing out a device doesn’t delete the encrypted copy of a vault which is on it. A device you don’t use for 180 days is signed out by itself.

### Change the address

Choose **Change the address** and enter the new one. Both addresses get a code, and you type both into AuthPass. Your vaults and mail addresses stay.

If you can’t open the old mailbox, choose **I can’t open the old one**. Then the address changes after 3 days. Until then, it can be stopped from the old address and from each of your devices.

### Sign out

**Sign out** only affects the device you’re using. Your vaults and mail stay in AuthPass Cloud. You can still open vaults which are on this device, but you can’t save changes to them until you sign in again.

### Delete the account

**Delete the account** shows first what goes away and what stays. AuthPass then sends a code to your address, to be sure that it’s you. For 7 days you can sign in and take the account back. After that, it’s erased with its vaults, attachments and mail.

If you can’t open your email, the account closes after 3 days, and you can’t take it back without that email.

## Before AuthPass 2.0.0

Older versions look different and only use the link. Choose **Login to AuthPass Cloud** and enter your email address. Open the link in the email and confirm on the page that you want to sign in. Keep AuthPass open meanwhile. [Get the current version](/download/) to use the code and to see your devices.

Do you need help? [Ask in the forum](https://forum.authpass.app/) or [write to us](/docs/contact/). Don’t post your code or the link.
