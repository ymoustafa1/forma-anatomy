[Forma Anatomy](../README.md) / Mac &nbsp; · &nbsp; [Installing on iPad instead?](../iPad/README.md)

# Install Forma Anatomy on Mac

**Requires Apple silicon and macOS 14 or later.** The Mac application is ready to use. You only need Xcode if you want to build the app yourself or install the iPad edition.

## 1. Check your Mac

Open **Apple menu  → About This Mac**. Look for an Apple M-series chip and macOS 14 or newer. The included application is arm64. Intel Macs cannot run it.

## 2. Download and extract

1. On your Mac, open the [public project page](https://github.com/ymoustafa1/forma-anatomy). You can download the app without a GitHub account.
2. [Download Forma-Anatomy-2.0.zip](https://github.com/ymoustafa1/forma-anatomy/releases/download/v2.0.0/Forma-Anatomy-2.0.zip) or select it under **Assets** on the [release page](https://github.com/ymoustafa1/forma-anatomy/releases/tag/v2.0.0).
3. Open **Finder → Downloads**. Double-click the ZIP if it has not already expanded. Allow space for the 1.42 GB download, the expanded files and a copy of the app.
4. Open the **Forma Anatomy** folder. It should contain the following four items.

```text
Forma Anatomy/
├── Forma Anatomy.app
├── Forma Anatomy - Source/
├── Prepare iPad.command
└── READ ME FIRST.txt
```

Finder may hide the `.app` extension. If the folder contains only Markdown guides and images, go back to the release and choose the named application ZIP.

<details>
<summary>Optional · Verify the downloaded ZIP before opening</summary>

If you kept the original file in Downloads, open Terminal and run

```sh
/usr/bin/shasum -a 256 "$HOME/Downloads/Forma-Anatomy-2.0.zip"
```

Compare the first 64 characters with the [published checksum](../SHA256SUMS.txt). If they differ, stop and download the file again. A matching hash confirms the bytes match the release. The app is locally signed and has no Apple notarization.

</details>

## 3. Copy the app

1. Select **Forma Anatomy.app** and press **Command-C**.
2. Press **Shift-Command-A** in Finder to open **Applications**.
3. Press **Command-V** and wait for copying to finish.
4. Open **Forma Anatomy** in Applications. Keep the original extracted folder together if you also plan to install on iPad.

### If macOS cannot verify the developer

Only proceed if you trust the source and have verified the file. Attempt to open the app once. If macOS blocks it solely because it cannot verify the developer, go to **System Settings → Privacy & Security**. Look under **Security** for Forma Anatomy, choose **Open Anyway** if available, authenticate and confirm.

If macOS reports malware or a damaged app, stop and verify the download. Keep system security protections enabled. See [Apple’s guide to safely opening apps](https://support.apple.com/en-us/102445).

## 4. Check that it works

The first launch shows the Forma logo and then a head study. A returning user may see a saved view instead. Drag to rotate, scroll to zoom, then click a structure and its name. Open **Using the atlas → Quick tour** for the controls. To verify offline access, open another model while disconnected.

| What you see | What to do |
| --- | --- |
| GitHub shows 404 | Open the [release list](https://github.com/ymoustafa1/forma-anatomy/releases) and choose the application ZIP under Assets. |
| The download ends in `.download` or `.crdownload` | Wait for the browser to finish. Resume a paused transfer before extracting. |
| The app cannot open its local port | Quit other copies of Forma Anatomy using **Command-Q** and open one copy from Applications. |
| The app starts on a different model | Use **Model library** to choose a view. The app can restore your previous session. |

## Updates and backup

Open **My bookmarks → Export backup** before replacing the app. Save the `.atlas` file outside the app and the extracted folder. Quit Forma Anatomy, copy the new release into Applications, and check your study records. Use **Import backup** if necessary.

[Set up the iPad edition](../iPad/README.md) · [Model credits and terms](../CREDITS.txt)
