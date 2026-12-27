There are two ways to install AuthPass on Windows 10 or later. Both need a 64-bit PC.

<table>
<thead><tr><td></td><th scope="col">Microsoft Store</th><th scope="col">Installer</th></tr></thead>
<tbody>
<tr><th scope="row">Fills logins in Chrome</th><td>Not yet</td><td>Yes, on Windows 11</td></tr>
<tr><th scope="row">Updates</th><td>Through the store</td><td>AuthPass looks for them</td></tr>
<tr><th scope="row">Signed</th><td>Yes</td><td>Not yet, so Windows shows a warning</td></tr>
</tbody>
</table>

You can change later. Your vault is a file of its own, and both versions open it.

## Microsoft Store

[Open AuthPass in the Microsoft Store](https://www.microsoft.com/store/apps/9P5N6ZNPSFBN) and choose **Install**.

## Installer

The installer is a beta of AuthPass 2.0.0, so keep a copy of your vault.

1. [Download the installer](https://data.authpass.app/data/artifacts/AuthPass-setup-latest.exe) and open it.
2. If Windows shows a warning, choose **More info**, then **Run anyway**. The installer isn’t signed yet.
3. Follow the steps and open AuthPass.

Next, [connect Chrome](/docs/chrome-extension-windows/) if you want AuthPass to fill your logins there.

## Chocolatey

If you use the package manager Chocolatey:

```shell
choco install authpass
```

The version there can be behind the installer. The [download page](/download/#dl-windows) shows all versions.
