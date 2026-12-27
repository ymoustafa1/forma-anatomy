[Forma Anatomy](../README.md) / iPad &nbsp; · &nbsp; [Optional native build with Xcode](Xcode.md)

# Install Forma Anatomy free on your iPad

[**Open the iPad installer in Safari →**](https://ymoustafa1.github.io/forma-anatomy/)

All you need is your iPad. This Home Screen web app stores the full 3D library, scans, lessons and questions offline. It uses no Mac, Xcode, subscription or developer certificate. There is no weekly renewal.

**Before you start** — Use iPadOS 17 or later and a regular Safari tab. Allow about 5 GB of free space during setup for the download, offline copy and temporary files. Check **Settings → General → iPad Storage**. Use Wi-Fi for the 1.42 GB download. If you opened the link inside another app, open it in Safari first.

## 1. Save the library in Files

1. Go to [ymoustafa1.github.io/forma-anatomy](https://ymoustafa1.github.io/forma-anatomy/) on your iPad.
2. Tap **Download ZIP**. Confirm **Download** if Safari asks. If you already have the official **Forma-Anatomy-2.0.zip** on the iPad, use that same file.
3. Wait for the download to finish. You can check the Downloads button near Safari’s address bar. In **Files → Browse**, look in **iCloud Drive → Downloads** or **On My iPad → Downloads**.
4. Leave the file zipped. Avoid tapping it in Files, which can expand it. If you already expanded it, the original ZIP should still be there. You can ignore the extracted folder.

The archive is the same one used for the Mac edition. The iPad installer reads the study library inside it. It never runs a Mac program or uploads your selected file. GitHub’s automatically generated **Source code** ZIP is a different file.

## 2. Add the app to your Home Screen

1. Return to the [installer page](https://ymoustafa1.github.io/forma-anatomy/) in Safari. Make sure the address starts with **ymoustafa1.github.io**, not the GitHub release page or this guide.
2. Tap **Share** (the square with an upward arrow), then **Add to Home Screen**. If the action is hidden, scroll down or tap **View More** below the sharing options. The **More** button next to the app icons shows sharing destinations.
3. Leave **Open as Web App** on if your version offers it. Tap **Add**.
4. Go to your Home Screen. Open the new **Forma Anatomy** icon while connected to the internet. This first launch saves the small app shell for offline use.

## 3. Import the full library once

1. Inside the new app, tap **Choose ZIP**. If prompted, tap **Choose File**. Browse to Downloads and select **Forma-Anatomy-2.0.zip**. Tap **Open** if shown.
2. Keep the app open while it checks the files. If you switch apps or lock the screen and installation stops, reopen the icon and select the same ZIP to resume.
3. Tap **Open Forma Anatomy**. Check that the 3D head appears. Drag to rotate, pinch to zoom and tap a structure to see its name.
4. Test offline access by disconnecting from the internet and reopening the icon. Open another study from **Model library**. After checking this, you can remove the downloaded ZIP from Files to free space, or keep it as a recovery copy.

<img src="../images/ipad-import.png" alt="The library is being checked in the Home Screen app" width="30%"> <img src="../images/ipad-complete.png" alt="The installation has finished and the Open Forma Anatomy button is available" width="30%"> <img src="../images/ipad-open.png" alt="The first 3D study on the Home Screen app" width="30%">

*The iPad Air simulator shows installation progress, the completed import and the first study.*

## Save your work

**My bookmarks → Export backup** saves your notes, scores, drawings and progress. Use **Share or Save to Files** or **Download** to keep the `.atlas` file outside the app. Keep it private. Use **My bookmarks → Import backup** to restore it. The Home Screen, native iPad and Mac editions have separate local records.

Like other web apps, Forma relies on iPadOS website storage. Clearing website data, removing the app or running low on storage may remove local files and records. Back up before making changes. If the library disappears, open the installer online and choose the original ZIP again.

## Help

| What happened | What to try |
| --- | --- |
| The icon opens in a normal Safari tab | Add the installer page again with **Open as Web App** on. A bookmark to the GitHub repository opens the wrong page. |
| I only see the three setup steps | Open the installed icon from the Home Screen. The **Choose ZIP** button appears in the installed app. |
| I can’t select the file | In Files, check for the original ZIP, wait for the full download, and download any iCloud placeholder to the device first. |
| The file fails verification | Use the [original 2.0 archive](https://github.com/ymoustafa1/forma-anatomy/releases/download/v2.0.0/Forma-Anatomy-2.0.zip) without modifying or recompressing it. |
| Storage is full or the installation paused | Free space without clearing Forma’s website data, reopen the app and choose the same file again. |
| Saving or AR behaves differently | Web sharing, printing and AR depend on Safari and the device. Download the file to Files. For a USDZ model, open it in Quick Look on a supported device. |
| I want the native app instead | Follow the [separate Xcode guide](Xcode.md). Only that installation path uses Apple development signing. |

Learn more from Apple about [adding a website as an app](https://support.apple.com/guide/ipad/ipad8f1f7a29/ipados) and [finding downloaded files](https://support.apple.com/guide/ipad/find-your-downloaded-files-on-ipad-ipad8cef35dc/ipados). WebKit explains [offline storage and eviction](https://webkit.org/blog/14403/updates-to-storage-policy/).

For noncommercial anatomy study only. This atlas has not been clinically validated. [Sources and terms](../CREDITS.txt)
