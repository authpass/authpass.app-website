AuthPass encrypts your vault on your device. Whoever stores the vault can’t read it, and that includes us.

## How your vault is encrypted

Your vault is one file in the KDBX format, which KeePass apps use too. It’s encrypted with AES or ChaCha20. The key is made from your master password with Argon2 or AES-KDF. Both are slow on purpose, so that guessing passwords takes a long time.

You can add a key file. Then the password alone doesn’t open the vault.

Nobody can reset your master password. If you lose it, the vault stays closed. Write it down and keep it somewhere safe.

## Where your vault is stored

You choose: in [AuthPass Cloud](/docs/authpass-cloud/), Google Drive, Dropbox or OneDrive, on a WebDAV server such as Nextcloud, or only on your device. Each service only gets the encrypted file.

If you turn on autofill on an iPhone or Mac, AuthPass keeps another encrypted copy of the vault on that device. It’s removed when you close the vault.

## What AuthPass sends over the internet

* **Website icons.** To show them, AuthPass sends the website addresses in your logins to our server. You can switch this off with **Load website icons** under **Settings → Security and privacy**. It’s off in the version from F-Droid.
* **Usage statistics.** Newer versions use a random ID saved on your device to count installations. Reports include device details, setup steps, storage choices and AutoFill activity. They exclude vault contents and the sites you visit. Turn off **Share usage statistics** under **Settings → Security and privacy** to stop reporting and remove the local ID. F-Droid builds send none.
* **AuthPass Cloud,** if you use it. We store your email address and your encrypted vault. Mail to the email addresses you create there arrives on our server. It isn’t encrypted like your vault.

The [privacy policy](/legal/privacy-policy) has the details.

## What AuthPass can’t protect

* **A device that isn’t safe.** Malware on your device can read what you type and what an open vault shows.
* **The clipboard.** AuthPass doesn’t clear a password you copied. It stays there until you copy something else. Autofill avoids the clipboard.
* **A weak master password.** Whoever gets a copy of your vault can try as many passwords as they like. Several random words are a good choice.

## Who checked it

The [source code of the app](https://github.com/authpass/authpass) is public, and so is the code that [reads and encrypts vaults](https://github.com/authpass/kdbx.dart). Anyone can read both.

We use AI tools to look for security problems in the code. No independent security company has audited AuthPass.

## How we test

More than 1,400 automatic tests run on GitHub when the code of the app changes. They check, for example, that AuthPass reads and saves vaults correctly, and that it refuses to fill a login on the wrong website. [Anyone can see the results](https://github.com/authpass/authpass/actions).

We also fill logins in the real Chrome on Windows and Linux, with made-up vaults. The [Linux guide](/docs/install/linux-installation/#tested-on) lists the systems we tried.

Tests find mistakes, but they can’t prove that there are none.

## If AuthPass ever goes away

Your vault doesn’t depend on us. Other apps that read the KDBX format, such as [KeePassXC](https://keepassxc.org/), can open it. If it’s in AuthPass Cloud, keep a copy somewhere else too.

## Report a security problem

Please write to <support@authpass.app> before you post about it in public. Say which version and device you used, and how to repeat the problem. Never send us your vault or your passwords.
