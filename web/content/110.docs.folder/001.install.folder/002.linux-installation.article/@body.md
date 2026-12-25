On Debian, Ubuntu, Linux Mint and related systems, use our apt repository. It has the newest version and updates with your system. For everything else there are packages on GitHub and Flathub.

## Debian, Ubuntu and Linux Mint

The repository is for 64-bit PCs (x86). These commands add it and install AuthPass:

```shell
curl -fsSL https://packagecloud.io/install/repositories/authpass/authpass/script.deb.sh | sudo env os=any dist=any bash
sudo apt-get install authpass
```

The first command runs a script from [packagecloud](https://packagecloud.io/authpass/authpass), which hosts our packages. `os=any dist=any` picks the repository that works on every distribution.

If you see `Unable to locate package authpass`, run both commands again.

## Download a package

The [newest release on GitHub](https://github.com/authpass/authpass/releases/latest) has a `.deb` and a `.tar.gz`. They don’t update by themselves.

## Flathub and Snap Store

AuthPass is on [Flathub](https://flathub.org/apps/app.authpass.AuthPass) and in the [Snap Store](https://snapcraft.io/authpass), but both have older versions right now. They miss the safer saves of [version 1.9.13](/articles/release-1-9-13/). The [download page](/download/#dl-linux) shows which version is where.

## Fill in logins

There is no autofill on Linux yet. Search in AuthPass with <kbd>Ctrl</kbd>+<kbd>F</kbd>, then copy the username with <kbd>Ctrl</kbd>+<kbd>B</kbd>, the password with <kbd>Ctrl</kbd>+<kbd>C</kbd> and the one-time code with <kbd>Ctrl</kbd>+<kbd>T</kbd>.

Is something not working? [Ask in the forum](https://forum.authpass.app/c/user-help/5) and tell us which distribution you use.
