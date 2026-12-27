[Forma Anatomy](../README.md) / iPad &nbsp; · &nbsp; [Mac installation](../Mac/README.md)

# Optional native iPad installation with Xcode

[**Only have an iPad? Install with Safari instead.**](README.md) The Home Screen edition uses the same offline library without a Mac or signing profile.

**Start on your Mac.** Download the ZIP once, prepare the project, then use Xcode to install the app on your own iPad. After installation you can disconnect the cable and study offline. You can skip installing the Mac app in Applications.

> [!IMPORTANT]
> This is a development build for personal study. Opening the ZIP in the iPad Files app cannot install it. With a free Apple Account, the signing profile lasts **seven days**. Keep the prepared project so you can [renew it](#renew) without downloading the library again. [Apple’s Personal Team limits](https://developer.apple.com/support/compare-memberships/)

[Requirements](#requirements) · [Download](#download) · [Prepare](#prepare) · [Pair](#pair) · [Sign](#sign) · [Install](#install) · [Renew](#renew) · [Troubleshooting](#troubleshooting)

<a id="requirements"></a>
## 1. Gather what you need

| Item | What to check |
| --- | --- |
| iPad | Open **Settings → General → About**. The iPadOS version must be **17.0 or later**. Check **General → iPad Storage** for room for the roughly 1.9 GB app plus installation space. |
| Mac | Use a Mac that can run a version of Xcode with device support for your iPadOS. An Apple silicon Mac is recommended. The macOS app’s minimum version alone does not guarantee Xcode compatibility. |
| Xcode | Install the full [Xcode app from Apple](https://apps.apple.com/app/xcode/id497799835). Check [Apple’s compatibility table](https://developer.apple.com/support/xcode/) if your iPad is newer than the installed Xcode. |
| Apple Account | Use **your own** Apple Account in Xcode. A free Personal Team works for personal testing. No GitHub account is needed. |
| Connection | Use a USB cable that carries data. Keep internet available for GitHub, Apple sign-in, device registration, signing and any Xcode components. |
| Mac storage | Reserve room for the 1.42 GB ZIP, extracted app, project library and build products. A practical allowance is 10 GB free after installing Xcode and its components. |

### Set up Xcode

1. Open **Xcode** from Applications. Complete Apple’s first-launch setup and install any required support components.
2. If asked which platform to install, select **iOS**. Xcode includes iPadOS support in the iOS platform. A simulator is optional for installation on a real iPad.
3. Select **Xcode → Settings** in the menu bar. Click **Apple Accounts** or **Accounts**, depending on the version.
4. Choose **Add Apple Account** or **+**, sign in, and complete two-factor authentication if prompted. Check that your account appears in the list. Close Settings.

<a id="download"></a>
## 2. Download the right file on the Mac

1. Open the [public project page](https://github.com/ymoustafa1/forma-anatomy) in a browser on your Mac. No account or GitHub app is required.
2. Open the [Forma Anatomy 2.0 release](https://github.com/ymoustafa1/forma-anatomy/releases/tag/v2.0.0). Expand **Assets** and click [Forma-Anatomy-2.0.zip](https://github.com/ymoustafa1/forma-anatomy/releases/download/v2.0.0/Forma-Anatomy-2.0.zip). Skip GitHub’s automatically generated **Source code** downloads.
3. In **Finder → Downloads**, wait for the download to complete. Double-click the ZIP if Safari has not already expanded it. You can [verify the ZIP checksum](../Mac/README.md) before extracting.
4. Move the **whole extracted folder** to a location you can keep for future renewals. Avoid a temporary folder or an online-only cloud location. If you already extracted it for the Mac edition, use that same copy.

```text
Forma Anatomy/
├── Forma Anatomy.app
├── Forma Anatomy - Source/
│   ├── iPad/
│   │   └── FormaAnatomy.xcodeproj
│   └── Native/
├── Prepare iPad.command
└── READ ME FIRST.txt
```

**Keep these items together.** The download stores the 3D library inside the Mac app once. The next step makes the second local copy used to build for iPad. The source folder also contains tests and tools omitted from this diagram.

<a id="prepare"></a>
## 3. Prepare the iPad project

### Option A · Use the included helper

1. Close any previously opened copy of the project in Xcode.
2. In Finder, double-click **Prepare iPad.command**. A Terminal window should open and report that it is preparing the offline library.
3. Wait for **Ready**. The helper verifies the local Mac app signature, copies the library, compares the files, and opens **FormaAnatomy.xcodeproj** in Xcode. It does not sign into Apple or install anything on the iPad.
4. In Finder, check **Forma Anatomy - Source → Web**. You should see **index.html**, **library.json** and **models** directly inside **Web**. If these are present, continue to step 4.

If macOS blocks the command, use the manual method below. You do not need to change system security settings. **Run iPad Simulator.command** is a separate tool that previews the app on the Mac.

### Option B · Use Finder only

1. In the extracted folder, Control-click **Forma Anatomy.app** and choose **Show Package Contents**.
2. Open **Contents → Resources**. Click the **Web** folder once and press **Command-C**.
3. Open a second Finder window with **Command-N**. Navigate to the extracted **Forma Anatomy - Source** folder.
4. Press **Command-V**. Wait until Finder finishes copying. **Web**, **Native** and **iPad** should now be siblings. Do not place **Web** inside **iPad** or inside another **Web** folder.
5. Open **iPad → FormaAnatomy.xcodeproj**. If Xcode asks about opening a downloaded project, review the source and proceed only if you trust it.

```text
Forma Anatomy - Source/
├── Native/
│   └── StaticFiles.swift
├── Web/
│   ├── index.html
│   ├── library.json
│   └── models/
└── iPad/
    └── FormaAnatomy.xcodeproj
```

<a id="pair"></a>
## 4. Connect and pair the physical iPad

1. Unlock the iPad and connect it directly to your Mac using the data cable. Keep it unlocked while Xcode prepares it.
2. If your Mac asks to allow the accessory, confirm only for your own device. If Finder asks, select the iPad in its sidebar and click **Trust**.
3. On the iPad, tap **Trust** at the **Trust This Computer?** prompt for your own Mac, then enter the iPad passcode on the iPad.
4. In Xcode, open the run destination menu beside the scheme and choose **Manage Devices**. You can also use **Xcode → Open Developer Tool → Device Hub** in recent Xcode versions. Older versions use **Window → Devices and Simulators**.
5. Select your physical iPad by its device name. Click **Pair** if shown. Wait for device preparation to finish or for Xcode to request Developer Mode.

Apple explains [device pairing](https://developer.apple.com/documentation/xcode/managing-your-simulated-and-physical-devices-in-device-hub) and [what trusting a computer allows](https://support.apple.com/en-us/109054).

### Enable Developer Mode on the iPad

Developer Mode allows development-signed applications to run and reduces some device protections. Enable it only on a device you control and only if you accept that tradeoff.

1. On the **iPad**, go to **Settings → Privacy & Security**. Scroll down to the Security section and tap **Developer Mode**.
2. Turn it on, read the warning and choose **Restart**.
3. After the restart, unlock the iPad. Confirm **Enable** or **Turn On** in the follow-up prompt and enter the device passcode if asked.
4. Reconnect the cable if needed. Return to Xcode and wait until the iPad is available.

**Missing Developer Mode?** Start pairing in step 4 first. Apple hides the setting until pairing has been initiated. See [Apple’s Developer Mode guide](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device).

<a id="sign"></a>
## 5. Tell Xcode who is signing the app

Signing lets iPadOS verify that the build is authorized for your device. Complete these settings in the project on your Mac.

1. Press **Command-1** in Xcode to show the Project navigator.
2. Click the blue **FormaAnatomy** project icon at the top of the left sidebar.
3. In the project editor, find **TARGETS** and select **FormaAnatomy** beneath it. The entry under **PROJECT** opens different settings.
4. Select **Signing & Capabilities** across the top. Choose **All** if there is a configuration filter.
5. If you see **Set Up Signing**, click it. Otherwise make sure **Automatically manage signing** is selected.
6. In **Team**, select the team associated with your own Apple Account. For a free account it usually includes **Personal Team**.
7. In **Bundle Identifier**, use a unique identifier for your copy. For example, start with `com.example.formaanatomy.study4826` and replace `example` and `study4826` with your own short, unique combination of letters and numbers. Use periods between components and no spaces. Keep this identifier for future installs.
8. If offered, click **Register Device**, **Set Up** or **Try Again** after checking the selected account and device. Wait for any red signing error to clear.

**Checkpoint** — Your team is selected, the signing identity is an Apple Development identity, and Xcode reports no unresolved signing issue. The product name on the iPad remains **Forma Anatomy** even when you change the bundle identifier.

[Apple’s signing and installation instructions](https://developer.apple.com/documentation/xcode/running-your-app-on-simulated-or-physical-devices)

<a id="install"></a>
## 6. Build and install

1. In Xcode’s top toolbar, choose the **FormaAnatomy** scheme.
2. Open the device selector beside it. Choose **your iPad’s actual name** under connected devices. A simulator or **Any iOS Device** cannot install the app on your iPad.
3. Keep the cable connected. Select **Product → Run** or press **Command-R**. The first build copies the complete model library and can take several minutes.
4. Watch Xcode’s activity area. **Build Succeeded** means compilation finished. Wait for installation to finish and the app to open on the iPad.
5. If the iPad reports **Untrusted Developer**, open **Settings → General → VPN & Device Management** and look under **Developer App**. Only confirm trust if it shows the exact Apple Account you used to sign this build. Follow the device prompts, then open Forma Anatomy again. If you see a different identity, stop and check signing in Xcode.
6. On the iPad, check that the Forma logo gives way to the head model. Drag the model, pinch to zoom, tap a structure and rotate the device. Open **Model library** and try a second view.
7. Click **Stop** in Xcode to end the debugging session. Relaunch **Forma Anatomy** from the iPad Home Screen. Once that works, disconnect the cable.

<img src="../images/ipad-study.png" width="320" alt="Guided study on the iPad Air simulator with the left coronary artery selected and a lesson panel below the model">

*Example from the iPad Air simulator. Open Guided study → From the left coronary trunk to the apex to try this lesson.*

<a id="renew"></a>
## 7. Keep the app working and protect your progress

With a free Personal Team, Apple’s provisioning profile expires **seven days after issuance**. The installed app can then stop opening. You can repeat the signing and installation from the same project without another 1.42 GB download.

1. While the app still opens, use **My bookmarks → Export backup**. Save the `.atlas` file somewhere outside the app, such as a personal folder in Files. Back up regularly and before updating.
2. Connect the iPad to the Mac, unlock it and open the **same** `FormaAnatomy.xcodeproj` you prepared.
3. Keep the **same Apple Account, team and bundle identifier**. Select the physical iPad and press **Command-R**. Allow Xcode to renew signing and install over the existing copy.
4. Check that your saved studies are still available. If needed, open **My bookmarks → Import backup** and select the file.

If the app has already expired, try reinstalling over the existing copy before deleting anything. Deleting the app can remove local records. For a new release, prepare a fresh folder so the new models replace the old set, then reuse your original signing identity and bundle identifier.

<a id="troubleshooting"></a>
## Troubleshooting

| Symptom | Next action |
| --- | --- |
| GitHub returns 404 | Open the [release list](https://github.com/ymoustafa1/forma-anatomy/releases) and expand Assets on the correct version. |
| The helper is blocked or opens as text | Follow **Option B** in step 3. No Terminal command is required. |
| Xcode cannot find **Web** or **StaticFiles.swift** | Compare your folder layout with the second diagram. Extract the entire ZIP again if you copied only the Xcode project. |
| The iPad is absent or unavailable | Unlock it, try a data cable, check Finder, then select the device in Device Hub. Resolve pairing and Developer Mode prompts. |
| Xcode says the device OS is unsupported | Check [Xcode compatibility](https://developer.apple.com/support/xcode/). Install the compatible Xcode or platform update, then reconnect. |
| The team list is empty | Open **Xcode → Settings → Apple Accounts**, sign in and return to the target. |
| Xcode cannot register the bundle identifier | Replace the example with a unique identifier and select your team again. Keep the working value for renewals. |
| No provisioning profile is found | Confirm automatic signing, internet access, your team and a physical run destination. Check the account limits linked above before creating more identifiers. |
| The app appears only on the Mac | Change the run destination from the simulator to the named physical iPad, then press **Command-R**. |
| Installation fails for storage | Free space on the iPad and Mac, then rerun. Keep the full **Web** directory intact. |
| Xcode says the build failed | Press **Command-5** for the Issue navigator. Start with the first red error. If requesting help, omit passwords, signing credentials, account details and device identifiers. |

This project was built for the iPad hardware target without device signing and tested on the iPad Air simulator. Physical iPad installation, device memory limits, Apple Pencil, printing and AR remain unverified.

[Back to the project](../README.md) · [Mac installation](../Mac/README.md) · [Anatomy credits](../CREDITS.txt)
