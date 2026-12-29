We recommend the signed Microsoft Store app for Windows 10 or later on a 64-bit PC. The separate installer is for beta testers who need Chrome filling.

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

The [2.0.0 beta installer](/download/#dl-windows) is unsigned. Back up your vault and key file before testing, or try a separate vault. If Windows can’t verify the publisher, use the signed Store app instead.

Next, [connect Chrome](/docs/chrome-extension-windows/) if you want AuthPass to fill your logins there.

## Chocolatey

If you use the package manager Chocolatey:

```shell
choco install authpass
```

The version there can be behind the installer. The [download page](/download/#dl-windows) shows all versions.
