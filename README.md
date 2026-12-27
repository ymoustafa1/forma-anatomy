# Forma Anatomy

**Offline study edition · 2.0** &nbsp; [Download for Mac and iPad · 1.42 GB](https://github.com/ymoustafa1/forma-anatomy/releases/download/v2.0.0/Forma-Anatomy-2.0.zip) &nbsp; · &nbsp; [Release notes](https://github.com/ymoustafa1/forma-anatomy/releases/tag/v2.0.0)

**On an iPad?** [Open the free installer in Safari](https://ymoustafa1.github.io/forma-anatomy/). You can install the full library on the iPad without a computer, Apple developer account or weekly reinstallation.

| Device | Requirements | Instructions |
| --- | --- | --- |
| **Mac** | Apple silicon, macOS 14 or later | [Install the Mac app](Mac/README.md) |
| **iPad · Safari** | iPadOS 17 or later, Safari and about 5 GB of free space during setup | [Install directly on iPad](iPad/README.md) |
| **iPad · native** | iPadOS 17 or later, a Mac with compatible Xcode, an Apple Account and a data cable | [Build with Xcode](iPad/Xcode.md) |

> [!IMPORTANT]
> Use **Forma-Anatomy-2.0.zip** under [Releases → Assets](https://github.com/ymoustafa1/forma-anatomy/releases/tag/v2.0.0). GitHub’s **Code → Download ZIP** and automatic **Source code** archives contain the guides and web installer code. The application and complete project are in the release asset.

<img src="images/ipad-landscape.png" alt="Forma Anatomy on an iPad Air simulator in landscape, showing the facial muscles and skull with the study tools on each side" width="860">

## How the single download works

**On the iPad alone**, keep the release ZIP intact. From the installer page in Safari, use **Share → Add to Home Screen**. Open the new icon and tap **Choose ZIP**. The app checks and saves the anatomy library locally. This is an offline web app. Native iPadOS features such as file sharing and Quick Look depend on browser and device support.

**With a Mac**, use the following native installation path.

The Mac app contains the full 3D library. **Prepare iPad.command** copies that library into the included Xcode project on your Mac. Xcode then installs an independent copy on the iPad. You can install either edition first. Once installed, both editions open their models offline, even with the other device switched off.

Only the Xcode installation uses Apple development signing. With a free Personal Team, [Apple requires a new build and installation every seven days](https://developer.apple.com/support/compare-memberships/). Keep the extracted project for renewals.

## Your first study

1. Open **Using the atlas → Quick tour** for a 56-second introduction.
2. Open **Guided study → From the left coronary trunk to the apex**. Rotate the heart and follow each prompt.
3. Tap a structure and then its name to see its study card. Press and hold when several structures overlap.
4. Open **My bookmarks → Export backup** to save your work. To transfer it, move the private `.atlas` file to the other device and use **Import backup**. Progress stays local to each installation.

The offline library contains 330 views, 7,295 selectable surfaces, 1,824 landmarks, 19 guided lessons and 200 practice questions. Some studies use schematic illustrations or combine different specimens.

## Updates and source

This release includes the editable Mac and iPad project files, the viewer code, and the adapted models in the application bundle. [Z-Anatomy’s terms](https://docs.google.com/document/d/1peWW_7IiVgTTAwcI_auv38YSJ6qGWRuTMxzzhkRpXIk/edit) call for sharing the integrated viewer and modified model. To inspect the web viewer in Finder, Control-click **Forma Anatomy.app → Show Package Contents** and open **Contents → Resources → Web**. For terms specific to each component, see the [source and adaptation notices](CREDITS.txt). The bundled “private study” labels describe local use. No login is required for the public download.

Version 2.0 is a complete installer. For updates, follow the instructions on the relevant release. Model library changes require following the update instructions for the new version. The Safari installer can receive web updates separately. Renewing a native iPad signing profile uses your existing files.

## Scope and verification

The Mac test opened all 330 views. The native iPad target compiled for arm64. In the iPad Air simulator, the Safari Home Screen app imported the original ZIP, opened the 3D head and kept a muscle selected through rotation. Separate WebKit tests opened studies and a CT scan with the web server stopped. Installation on a physical device, Pencil input, AirPrint and AR have not been verified.

For noncommercial anatomy study. The app has not undergone clinical validation. Check anatomical details against course materials. Do not use it for diagnosis, treatment or procedural planning. Keep the [model credits and licence notices](CREDITS.txt) with the application and source.

[Mac instructions](Mac/README.md) · [iPad instructions](iPad/README.md) · [Download checksum](SHA256SUMS.txt)
