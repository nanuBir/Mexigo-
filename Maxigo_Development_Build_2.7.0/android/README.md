# MAXIGO Android host scaffold (Build 2.5.0)

This repository now includes an Android Studio-importable Capacitor host scaffold. Native host registration includes the existing Bluetooth Classic SPP plugin and the new USB Host plugin. It is source integration only until dependencies/platform sync and an Android build are completed.

## Setup
1. Install Node.js 20+ and Android Studio with Android SDK 35 and a compatible JDK (17).
2. From the project root, run `npm install`.
3. Run `npm run build` to create the web bundle.
4. Run `npm run cap:sync` to sync web assets and native plugin configuration.
5. Open the `android/` directory in Android Studio. If your environment requires a Gradle wrapper, generate it using the installed compatible Gradle (`gradle wrapper --gradle-version 8.9`) or Android Studio's Gradle tooling.
6. Build and install on a physical Android device. Test Bluetooth permissions and USB permission prompts.

## Included native bridges
- `MaxigoBluetoothSppPlugin`: bonded Classic Bluetooth SPP/RFCOMM devices and raw send.
- `MaxigoUsbPrinterPlugin`: USB host enumeration, Android USB permission, bulk OUT endpoint claim and raw send.

The Android activity registers both plugins. The Kotlin source is included in the app module's source set.

## USB limitations
- USB Host / OTG and Android permission are required.
- This implementation selects the first bulk OUT endpoint it finds and does not implement device-specific interface setup, alternate settings, printer-class status, bidirectional status, raster conversion, firmware-specific flow control, or acknowledgement.
- A successful transfer does not prove the label printed.
- Device detach handling and reconnect logic remain pending.

## Version note
This is a scaffold using Capacitor 7, Android Gradle Plugin 8.7.3, Kotlin 2.0.21, Gradle 8.9 compatibility, SDK 35 and minimum Android API 23. Build/test compatibility must be confirmed in the actual Android environment before release.


## Build 2.6.0 LAN TCP bridge
- Registered `MaxigoLanPrinterPlugin` connects to a configured IP/hostname and TCP port (default 9100), writes raw bytes, and disconnects.
- It does not scan the network, query printer status, confirm label output, or automatically select protocol. Use only a printer configured to accept raw TCP and confirm its port in its manual.
- Test on an Android device connected to the same network.
