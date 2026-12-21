If you already use Google Authenticator, you can add its time-based codes to
your AuthPass database without setting up two-step verification again on each
website. You’ll need two devices and **one account per export**.

<!--more-->

## Before you start

Use the device running Google Authenticator to display the QR code. On a
second device, open AuthPass for Android or iOS, version 1.9.9 or later.

Anyone who can open the database will be able to generate the codes you add.
If you share a database or prefer to keep your second factor separate from
your passwords, keep that in mind when choosing where to store the code.

## 1. Export one account from Google Authenticator

1. Open Google Authenticator and choose **Menu → Transfer codes → Export codes**.
2. Unlock the device if prompted. Deselect every account except the one you want to add.
3. Tap **Next** and leave the QR code on screen.

!!! warning "Keep the QR code private"
    The export contains the secret used to generate future codes. Scan it directly.
    Don’t take a screenshot, send it to yourself or upload it to a QR reader.

## 2. Scan it into the matching AuthPass entry

1. On the second device, unlock your database and open the login for the same website and username.
2. Tap **Add Field** and choose **One Time Password (Time Based)**.
3. Allow camera access if prompted, then point the camera at the export QR code.
4. Save the database. The entry now shows a **One Time Token** and a countdown.

## 3. Check that it works

Wait for the next code and compare the two devices. The codes should match.
Try signing in to the website with the code from AuthPass while you still
have access to Google Authenticator. Keep your recovery codes somewhere safe.

Repeat these steps for each account you want to copy.

## If something goes wrong

* **Unsupported OTP Migration** means the export didn’t contain exactly one account. Go back to Google Authenticator and select just one.
* **Different codes** can mean you chose a different account or the clocks disagree. Check the username and automatic time settings on both devices, then compare again after the countdown restarts.

If you’re setting up a new login, you can
[scan the website’s own setup code directly](/articles/release-1-4-0-one-time-token-totp).
Google also has [instructions for exporting codes](https://support.google.com/accounts/answer/1066447).
