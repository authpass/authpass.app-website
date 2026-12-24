# Linux Installation

The way to install on linux very much depends on your platform. The
preferred way is to use a package manager which will keep the app up to date.

If you use AuthPass for Linux [please provide feedback](https://forum.authpass.app). Thanks!

## Snap Store

Especially for Ubuntu this might be the easiest way. Download from the Snap Store.


<center><a href="https://snapcraft.io/authpass" ><img alt="Get it from the Snap Store" src="https://snapcraft.io/static/images/badges/en/snap-store-black.svg" /></a></center>

## Flathub flatpak release

<center><a href="https://flathub.org/apps/details/app.authpass.AuthPass"><img width='240' alt='Download on Flathub' src='https://flathub.org/assets/badges/flathub-badge-en.png'/></a></center>

## Debian Apt repository

For Debian, Ubuntu, Linux Mint and other Debian based distributions (64-bit x86) there is an [apt repository on packagecloud.io](https://packagecloud.io/authpass/authpass).

```shell
# Add repository
curl -fsSL https://packagecloud.io/install/repositories/authpass/authpass/script.deb.sh | sudo env os=any dist=any bash
# Install authpass
sudo apt-get install authpass
```

`os=any dist=any` selects the repository which works on every distribution. If you have previously added the repository and see `Unable to locate package authpass`, run both commands again.

## Manual Downloads

* Download the latest `.tar.gz`: [![AuthPass-setup-stable.exe](https://data.authpass.app/data/artifact.download/authpass-linux-stable.deb/shield)](https://data.authpass.app/data/artifact.download/authpass-linux-stable.deb)
* Mirror: [available on FossHub](https://www.fosshub.com/AuthPass.html)
* [GitHub releases](https://github.com/authpass/authpass/releases)

!!! hint "Keep up to date"
   AuthPass is updated regularly. Please check regularly for updates.
   These provide regular updates, bugfixes and feature enhancements.
