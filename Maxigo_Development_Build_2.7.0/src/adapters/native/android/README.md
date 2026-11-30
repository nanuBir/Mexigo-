# Android Bluetooth Classic SPP bridge (Build 2.4.0)

This is native Capacitor plugin source; the current repository is still a Vite web app and does not contain a Capacitor Android project. **It is not installed or compiled into the web build.**

## Host integration required
1. Create/maintain the Android host using Capacitor Android and add the plugin class to its plugin registration.
2. Include Android permissions in the host manifest (Android 12+ `BLUETOOTH_CONNECT`; `BLUETOOTH_SCAN` for discovery; legacy `BLUETOOTH`/`BLUETOOTH_ADMIN` with `maxSdkVersion=30`). Runtime permission alias is declared by the plugin.
3. Use a supported target Android SDK and test permission behavior on Android 11 and Android 12+.
4. Pair printer in Android Settings first; this plugin lists bonded devices only and does not perform discovery pairing.
5. Register the `MaxigoBluetoothSPP` plugin and verify socket connection/send/close with physical printer models.

## API exposed
- `scanPaired()` -> `{ devices: [{ name, address }] }`
- `connect({ address })` -> `{ connected, name, address }`
- `send({ base64 })` -> `{ bytesWritten }`
- `disconnect()` -> `{ disconnected }`

Uses Bluetooth Classic RFCOMM Serial Port Profile UUID `00001101-0000-1000-8000-00805F9B34FB`. A successful write is not a printer acknowledgement. This starter plugin has not been compiled or tested on hardware; production work must include socket timeouts, lifecycle/reconnect handling, device-specific flow control, duplicate-print prevention, permission review and model test matrix.


## USB bridge (Build 2.5.0)
The Android host also registers `MaxigoUsbPrinter`. API: `listDevices()` returns attached USB host devices; `connect({deviceId})` requests permission and claims a bulk OUT endpoint; `send({base64})` writes raw bytes; `disconnect()` releases interface and device connection. This is a low-level starter, not a universal USB driver. Device-specific initialization, endpoint selection, status/acknowledgement, unplug handling and test matrix are outstanding. See `android/README.md` for host setup.
