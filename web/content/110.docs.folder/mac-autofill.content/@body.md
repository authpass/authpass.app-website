Use AuthPass to fill passwords in Safari and Mac apps that support AutoFill. You need Touch ID, macOS 14 or later and [AuthPass 1.10.0 or later](/download/#dl-mac). The steps below show AuthPass 2.0.0.

<figure>
<video controls playsinline preload="none" width="1280" height="1080" poster="/video/mac-autofill.jpg" aria-label="Set up Mac AutoFill and choose a login in AuthPass"><source src="/video/mac-autofill.mp4" type="video/mp4"></video>
<figcaption><h4>From an open vault to choosing a login in Safari (26 seconds, no sound).</h4></figcaption>
</figure>

## Set up AutoFill

Open your vault in AuthPass. Safari and other Mac apps need a **KDBX 4** vault. If yours needs an upgrade, back it up first and check that your other KeePass apps support KDBX 4.

In **Settings → AutoFill**, turn on the switch next to your vault. Under **Safari and other apps**, click **Turn on**.

<figure>
<img src="/images/mac-autofill/turn-on.png" width="560" height="368" loading="lazy" alt="The Personal vault is enabled. The Turn on button is to the right of Safari and other apps.">
<figcaption><h4>If you see <strong>System Settings</strong> instead of <strong>Turn on</strong>, AuthPass is already enabled on your Mac.</h4></figcaption>
</figure>

Follow the macOS prompt. To check your settings, search for **AutoFill** in System Settings. On recent versions of macOS, go to **General → AutoFill &amp; Passwords**. Turn on **AutoFill Passwords and Passkeys**, then enable **AuthPass** under **AutoFill from**.

<figure>
<img src="/images/mac-autofill/system-settings.png" width="488" height="250" loading="lazy" alt="The main AutoFill switch and the AuthPass switch are both on, with their knobs on the right.">
<figcaption><h4>Both switches are on when the knobs are on the right.</h4></figcaption>
</figure>

Return to AuthPass and look for **Safari and other apps · Ready** under your vault.

## Fill a login in Safari

Click the username field on the sign-in page. Choose a suggested login from AuthPass and confirm with Touch ID when asked.

If you open the AuthPass list instead, check the website at the top of the window. Select the account you want and click **Fill**.

<figure>
<img src="/images/mac-autofill/choose-login.png" width="460" height="380" loading="lazy" alt="AuthPass shows two logins for example.com. The personal account is selected and Fill is at the bottom right.">
<figcaption><h4>When you have more than one account, check the username beneath each entry.</h4></figcaption>
</figure>

## Use passkeys

You can sign in with an existing passkey on macOS 14 or later. Creating a passkey needs macOS 15 or later. Start in the website’s account settings, check the website and account in AuthPass, then choose the vault. Keep an alternative way to sign in.

## If a login is missing

Open the correct vault, check the website address in the login and check that AutoFill is enabled for that vault. If Safari asks for Touch ID twice, check **Touch ID & Password** in System Settings too.

## Chrome on a Mac

The [AuthPass Chrome extension](/docs/chrome-autofill/) pairs separately for filling passwords. It needs Apple silicon and macOS 15 or later. Use the system AutoFill provider for passkeys on a Mac.
