## Privacy Policy

CodeUX.design e.U. built the AuthPass app as an Open Source app. This SERVICE is provided by CodeUX.design e.U. at no cost and is intended for use as is.

This page is used to inform visitors regarding our policies with the collection, use, and disclosure of Personal Information if anyone decided to use our Service.

If you choose to use our Service, then you agree to the collection and use of information in relation to this policy. The Personal Information that we collect is used for providing and improving the Service. We will not use or share your information with anyone except as described in this Privacy Policy.

The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, which is accessible at AuthPass unless otherwise defined in this Privacy Policy.

**Information Collection and Use**

For a better experience, while using our Service, we may require you to provide us with certain personally identifiable information. The information that we request will be retained by us and used as described in this privacy policy.

What we get depends on what you use:

*   [The app](#the-app) works without an account. Your vault and your master password stay with you.
*   [AuthPass Cloud](#authpass-cloud) is optional. It stores your encrypted vault and needs your email address.
*   [This website](#this-website), authpass.app, counts visits without cookies.

## The app

You need no account, and no email address. Your vault stays on your device, or where you put it. Unless you use AuthPass Cloud, we never get it. Your master password never leaves your device.

**App statistics**

AuthPass uses Matomo to estimate how many installations are active, which releases people use and where features fail. In native versions with **Share usage statistics**, reporting is on by default. You can turn it off in **Settings → Security and privacy** to stop future reports on that device. F-Droid builds do not send these statistics.

Newer native versions save a random visitor ID locally while reporting is on. Matomo uses it to recognize the same installation across restarts and updates. AuthPass does not derive this ID from your hardware or link it to your email address, AuthPass Cloud account or vault. Turning reporting off deletes the local ID. It does not erase reports already sent. Turning it back on creates a new ID. Earlier versions with this switch used a new ID for each app session.

The web app at web.authpass.app has the same switch. There, the random ID is new each time the page loads, and we don’t save it in your browser. We only save your choice. So we can count visits, but not recognize you the next time. A report only says whether AuthPass was opened in this browser before. Your browser also tells Matomo its name and version and your system, as it does with every website. If you enable Do Not Track or Global Privacy Control in your browser, reporting is off until you turn it on.

Reports include the app version and build, platform, processor architecture, distribution and release track when known. Newer versions also report the OS version (up to major and minor), device type, manufacturer and model family when available. They exclude your device name, serial number and hardware identifiers. On Linux, reports include the distribution and desktop, such as Ubuntu and GNOME, if they are on our lists of common names. Otherwise they say "other" or "unknown".

AuthPass counts selected screens, setup steps, vault creation, opening and saving, merge outcomes, Quick Unlock and error categories. Timings are grouped into ranges. Newer versions also report which storage option you choose and use, such as a file picker, a URL or a supported cloud service. Reports exclude paths, URLs, server addresses and account details.

AutoFill statistics include whether a provider is enabled, selected AutoFill settings, whether Chrome is paired with AuthPass, and counts of requests to fill or save logins, fill codes and create or use passkeys. They include outcomes such as submission, cancellation and failure where available. Apple credential extensions keep local counts for the main app to collect. They do not contact Matomo. Reports exclude vault contents, credentials, codes, filenames, field names, visited sites, app names and error messages.

Older app and web vault versions may still use earlier analytics code, including [Google Analytics](https://policies.google.com/privacy). Older native versions may report device and screen details, field labels, file metadata or error text and may lack the switch. Updating is the way to get the new controls when available.

**Website icons**

To show the icons of websites next to your logins, AuthPass sends the website addresses in your logins to our server. It does not send usernames or passwords. The server keeps the address of a website together with its icon, but not who asked for it. You can turn this off with **Load website icons** under **Settings → Security and privacy**. The version from F-Droid leaves it off until you turn it on.

**News in the app**

When it starts, the app asks our server whether there is a message for its users. It sends the version of the app and the system it runs on. The version from F-Droid only does this if you turn it on.

**Google Drive**

You can keep a vault in your Google Drive. This is optional, and AuthPass only connects to Google after you sign in there. You sign in with Google, so AuthPass never sees your Google password.

From version 2.0.0, AuthPass only gets access to the files you choose on a page of Google, and to the vaults it creates for you. It cannot see your other files. AuthPass uses this access to list these vaults, to open the one you pick, and to save your changes. Older versions ask for access to all files in your Google Drive, and show you the names of your files and folders when you look for a vault. AuthPass also shows the email address of your Google account, so you can see where a vault is stored.

AuthPass connects your device directly to Google. Your Google Drive data does not pass through our servers, and we do not sell it, use it for advertising or share it with anyone. The app keeps this on your device:

*   your sign-in, so that you do not have to sign in every time;
*   a copy of your encrypted vault, so that you can open it without an internet connection; and
*   a technical log, which can contain the names of these files and the name and email address of your Google account. We only receive it if you send it to us, for example when you report a problem.

You can sign out of Google Drive in AuthPass. You can also remove AuthPass from the [connections of your Google account](https://myaccount.google.com/connections) at any time.

AuthPass's use and transfer to any other app of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

**AuthPass extension for Chrome**

The use of information received from Google APIs will adhere to the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements. The extension uses page and login information only to fill the login you choose, or to save it in your own vault when you ask for that. Nobody at AuthPass can read it.

The [privacy notice for the extension](https://github.com/authpass/authpass/blob/main/browser_extensions/autofill/chrome/store/PRIVACY.md) has all the details.

## AuthPass Cloud

AuthPass Cloud is optional. AuthPass works without it. If you use it, we store this on our server:

*   **Your email address.** You sign in with it. We store it as soon as somebody asks to sign in with it. We send an email to it when somebody asks for one, when a new device signs in, and when the address is about to change or the account is about to be deleted. If you change the address without a code from the old one, that takes three days, and we store both until then.
*   **Your vaults.** AuthPass encrypts a vault on your device before it uploads it, so we cannot read what is in it. We never get your master password. We do see the name of a vault, its size, when it was saved and roughly when it was last opened. We also keep some earlier versions, the oldest for up to about five years, so that a mistake can be undone.
*   **What belongs to a vault.** You can share a vault with a link, and store attachments separately. We can read the names of these links and attachments, but not what is in the attachments.
*   **Your AuthPass mail.** If you create email addresses in AuthPass Cloud, the mail sent to them arrives on our server and is stored there. It is not encrypted like your vault, so we could technically read it. We also store the name you give to such an address, and which login it belongs to.
*   **Your sign-ins.** For each one, we store the system of the device, the version of the app, the time, when it was last used, whether you signed in with a code instead of an older link, and whether you reported the device as lost. If you use a page in your browser, we store the details your browser sends about itself instead. A device which is not used for 180 days is signed out. We keep these details after a device is signed out, with the time of that, until the account is erased.
*   **Emails for signing in.** So that nobody can use us to flood somebody with emails, we count them. For about a day we keep a fingerprint (hash) of the email address and of the IP address which asked for the email. If somebody types a wrong code, we also keep a fingerprint of the email address for up to 30 days, to protect it against guessing.

We only use this to run AuthPass Cloud and to protect it against abuse. For our own statistics about it, we only count totals, such as the number of accounts.

The pages of cloud.authpass.app where you confirm your email address or delete your account load nothing from other services.

If you delete a single vault, a mail or a mail address, AuthPass stops showing it. We erase it for good when you delete the account.

You can [delete your account](https://cloud.authpass.app/user/delete) at any time. If you confirm it with an email, the account closes right away. In AuthPass you can also delete it without that email, then it closes after three days. For seven days after it closed you can sign in and take it back, or erase it at once. After these seven days we erase your email address, your own vaults with all their versions, your mail and your sign-ins. We keep a random number for the account, the dates when it was created and deleted, and a fingerprint (hash) of the address. The address can't be read from it, but somebody who already knows an address could check whether it matches. What you saved in a vault which somebody else shared with you stays there. Copies of your vault on your own devices stay, too. Our backups still have what you deleted until they expire, after at most 15 months.

## This website

**Website statistics**

We use our own Matomo service at stats.codeux.dev to see which pages people read and which downloads, stores and help links they choose. On authpass.app we send the published page address, a page category and, for selected links, a destination category such as Google Play or Windows download. We also recognize a short list of campaign names such as newsletter and GitHub. We strip other query parameters, URL fragments and the referring address. A click on a link to the web app tells us someone chose that link. It tells us nothing about what they did inside the vault.

This website's analytics use no cookies or persistent browser identifier. To skip these requests, enable Do Not Track or Global Privacy Control in your browser. The public website and the vault at web.authpass.app are separate applications.

**Forum comments on this website**

Guides and articles show comments from our forum at forum.authpass.app. Your browser loads them directly from the forum, so the forum receives your IP address, browser details and the address of the page.

**Newsletter**

If you subscribe to our newsletter, we use your email address to send you news about AuthPass. The newsletter is sent by [Brevo](https://www.brevo.com/legal/privacypolicy/), which stores your address and signup details for us. Brevo receives your address when you submit the form, but we only add you to the list after you click the link in a confirmation email. Your browser connects directly to Brevo when you sign up and confirm, so Brevo also receives your IP address and browser details.

Brevo counts how often emails are opened and links are clicked. To do this, emails can contain a small image loaded from Brevo, and links pass through Brevo before they reach the page. We have set it up so that these counts are not linked to individual subscribers. To leave, use the unsubscribe link in any newsletter or write to hello@authpass.app.

## For everything

**Log data**

Like other web services, our servers receive an IP address, request time and client information when a device connects. Matomo on stats.codeux.dev is configured to remove detailed visit data after 180 days during scheduled cleanup. Aggregate reports can be kept longer. This setting applies to Matomo analytics, separate from hosting logs.

We delete the logs of AuthPass Cloud after at most five weeks. This includes the log of our mail server, which has the email addresses of senders and recipients.

**Cookies**

Cookies are files with a small amount of data that are commonly used as anonymous unique identifiers. These are sent to your browser from the websites that you visit and are stored on your device's internal memory.

This Service does not use these “cookies” explicitly. However, the app may use third party code and libraries that use “cookies” to collect information and improve their services. You have the option to either accept or refuse these cookies and know when a cookie is being sent to your device. If you choose to refuse our cookies, you may not be able to use some portions of this Service.

**Service Providers**

We may employ third-party companies and individuals due to the following reasons:

*   To facilitate our Service;
*   To provide the Service on our behalf;
*   To perform Service-related services; or
*   To assist us in analyzing how our Service is used.

We want to inform users of this Service that these third parties have access to your Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.

**Security**

We value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.

**Links to Other Sites**

This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. Therefore, we strongly advise you to review the Privacy Policy of these websites. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.

**Children’s Privacy**

These Services do not address anyone under the age of 13. We do not knowingly collect personally identifiable information from children under 13\. In the case we discover that a child under 13 has provided us with personal information, we immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we will be able to do necessary actions.

**Changes to This Privacy Policy**

We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted on this page.

**Contact Us**

If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at hello@authpass.app.

This privacy policy page was created at [privacypolicytemplate.net](https://privacypolicytemplate.net) and modified/generated by [App Privacy Policy Generator](https://app-privacy-policy-generator.firebaseapp.com/)
