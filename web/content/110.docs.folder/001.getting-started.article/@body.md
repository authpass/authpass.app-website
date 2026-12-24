# Installation & Getting started 

First, start by installing AuthPass on your device.

{{render content=rootNode.embed.references.storeBadges /}}

* **Mac Desktop**: [Mac App Store](https://apps.apple.com/app/authpass-password-manager/id1478552452?ls=1&mt=12&at=11l8ru) or [check the releases](https://github.com/authpass/authpass/releases)
* **Android**: [Google Play Store](https://play.google.com/store/apps/details?id=design.codeux.authpass&referrer=utm_source%3Dwebsite) or [F-Droid](https://f-droid.org/packages/design.codeux.authpass.fdroid/)
  !!! hint
      The play store version is very much preferable, as it is the version updated the earliest
      and contains support for Google Drive and Dropbox.
* **iOS (iPhone & iPad)**: [App Store](https://apps.apple.com/app/authpass-password-manager/id1479297675?ls=1&ct=website&at=11l8ru)
* **Linux (Ubuntu, etc.)**: [Linux Installation guide](../install/linux-installation)
* **Windows 10**: Download installer: [![AuthPass-setup-stable.exe](https://data.authpass.app/data/artifact.download/AuthPass-setup-stable.exe/shield)](https://data.authpass.app/data/artifact.download/AuthPass-setup-stable.exe)

{{render content=rootNode.embed.references.storeBadges /}}

# Fill logins and use passkeys

On Android, AuthPass can [fill logins in apps and browsers](../android-autofill)
and [sign you in with passkeys](../passkeys).

# Encryption / Security

All passwords in AuthPass are fully encrypted. Your passwords **never** leave your device unencrypted and
are always stored encrypted. Make sure to remember your password as it is not recoverable.

AuthPass itself has absolutely no server component, so it will never store your passwords on a server.
But we **highly recommend using a cloud storage service** like Dropbox, Google Drive or (your own)
Web DAV. This way your password files are always backed up when your devices crashes or gets otherwise
corrupted.

!!! warning
    Do not store your password files locally on a mobile device without a backup! 
