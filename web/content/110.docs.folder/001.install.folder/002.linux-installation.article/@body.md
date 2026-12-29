For a stable release on a 64-bit PC (x86), [choose the .deb or .tar.gz package](/download/#dl-linux). The apt repository currently includes beta builds.

## Debian, Ubuntu and Linux Mint

Use the stable `.deb` on Debian, Ubuntu or Linux Mint. Open the downloaded file with your system’s package installer.

## If you use apt

The [packagecloud repository](https://packagecloud.io/authpass/authpass) includes both 1.10.0 and the 2.0.0 beta. A normal update can select the beta. On a system with this repository configured, check before you install or update.

```shell
apt-cache policy authpass
```

Look at **Installed** and **Candidate**. If the candidate is a beta and you want to keep the stable version, disable the AuthPass repository in your software sources before updating. If you already have the beta, back up your vault and key file before changing versions.

## Download a package

The [stable packages](/download/#dl-linux) don’t update by themselves. Check for new releases periodically.

## Flathub and Snap Store

For [Flathub](https://flathub.org/apps/app.authpass.AuthPass), check your installed version with `flatpak info app.authpass.AuthPass`. The [Snap Store](https://snapcraft.io/authpass) stable channel is older than [version 1.9.13](/articles/release-1-9-13/), which improved how AuthPass saves changes.

## Fill logins in Chrome

From version 2.0.0, AuthPass fills your logins in Google Chrome. You need:

* a 64-bit PC (x86)
* AuthPass from the apt repository or the `.deb`. The versions from Flathub and the Snap Store can’t connect to Chrome.
* Chrome from [google.com/chrome](https://www.google.com/chrome/), not a Snap or Flatpak
* a desktop that tells AuthPass when the screen is locked, such as GNOME, KDE Plasma or Xfce. AuthPass doesn’t offer this on Sway or i3.

In AuthPass, choose **Settings → AutoFill → Pair Chrome**. The steps are the same as in the [Windows guide](/docs/chrome-extension-windows/), but AuthPass asks for the password of your computer instead of Windows Hello.

Two things are different from Windows:

* **On Wayland, AuthPass can’t come to the front by itself** when Chrome asks for a login. GNOME shows a notification, and KDE highlights AuthPass in the panel. Click there to choose the login.
* **After an update, restart AuthPass.** Until then, Chrome says that it can’t reach AuthPass.

## Tested on

We tried a preview of AuthPass 2.0.0 with Chrome 159 on these systems. On each of them we installed the `.deb`, opened a vault, paired Chrome, filled a login and locked the screen. After the lock, AuthPass asked for the password again, as it should.

<table>
<thead><tr><th scope="col">System</th><th scope="col">Desktop</th><th scope="col">Tested by</th><th scope="col">Date</th></tr></thead>
<tbody>
<tr><th scope="row">Ubuntu 26.04</th><td>KDE Plasma 6.6, Wayland</td><td>AuthPass</td><td>Dec 27, 2026</td></tr>
<tr><th scope="row">Ubuntu 24.04</th><td>GNOME 46, Wayland</td><td>AuthPass</td><td>Dec 26, 2026</td></tr>
<tr><th scope="row">Ubuntu 24.04</th><td>Xfce 4.18, X11</td><td>AuthPass</td><td>Dec 26, 2026</td></tr>
</tbody>
</table>

Your system isn’t in the list? AuthPass may still work there. We just haven’t tried it.

**Help us make this list longer.** [Tell us in the forum](https://forum.authpass.app/new-topic?category=experience&title=AuthPass%20on%20Linux%3A%20%28your%20distribution%20and%20desktop%29&body=Distribution%20and%20version%3A%0ADesktop%2C%20and%20Wayland%20or%20X11%3A%0AAuthPass%20version%2C%20and%20where%20you%20got%20it%3A%0AChrome%20version%3A%0A%0AWhat%20works%20%28open%20a%20vault%2C%20fill%20a%20login%20in%20Chrome%2C%20lock%20the%20screen%29%3A%0AWhat%20doesn%27t%20work%3A%0A%0A%28Please%20leave%20out%20passwords%2C%20pairing%20codes%20and%20the%20names%20of%20your%20accounts.%29%0A) how AuthPass works on your system, even if something doesn’t. You need a forum account. We read each report before we add it, with your forum name if you like.

{{render content=node.embed.figures.kde/}}

{{render content=node.embed.figures.gnome/}}

{{render content=node.embed.figures.xfce/}}

## Without Chrome

In other browsers and apps, copy your logins. Search in AuthPass with <kbd>Ctrl</kbd>+<kbd>F</kbd>, then copy the username with <kbd>Ctrl</kbd>+<kbd>B</kbd>, the password with <kbd>Ctrl</kbd>+<kbd>C</kbd> and the one-time code (TOTP) with <kbd>Ctrl</kbd>+<kbd>T</kbd>.

Is something not working? [Ask in the forum](https://forum.authpass.app/c/user-help/5) and tell us which distribution you use.
