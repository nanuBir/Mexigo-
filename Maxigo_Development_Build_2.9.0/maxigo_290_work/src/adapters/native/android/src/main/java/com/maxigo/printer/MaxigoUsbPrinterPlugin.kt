package com.maxigo.printer

import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.hardware.usb.*
import android.os.Build
import android.util.Base64
import com.getcapacitor.*
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.IOException

@CapacitorPlugin(name = "MaxigoUsbPrinter")
class MaxigoUsbPrinterPlugin : Plugin() {
    private val permissionAction = "com.maxigo.app.USB_PERMISSION"
    private var pendingCall: PluginCall? = null
    private var receiverRegistered = false
    private var connection: UsbDeviceConnection? = null
    private var activeInterface: UsbInterface? = null
    private var outEndpoint: UsbEndpoint? = null
    private val permissionReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: Intent) {
            if (intent.action != permissionAction) return
            val call = pendingCall ?: return
            pendingCall = null
            val granted = intent.getBooleanExtra(UsbManager.EXTRA_PERMISSION_GRANTED, false)
            val device = parcelDevice(intent)
            if (granted && device != null) openDevice(call, device) else call.reject("USB permission denied")
        }
    }

    @Suppress("DEPRECATION")
    private fun parcelDevice(intent: Intent): UsbDevice? = if (Build.VERSION.SDK_INT >= 33) intent.getParcelableExtra(UsbManager.EXTRA_DEVICE, UsbDevice::class.java) else intent.getParcelableExtra(UsbManager.EXTRA_DEVICE)

    @PluginMethod
    fun listDevices(call: PluginCall) {
        val manager = context.getSystemService(Context.USB_SERVICE) as UsbManager
        val result = JSArray()
        manager.deviceList.values.forEach { d -> result.put(JSObject().apply {
            put("id", d.deviceId.toString()); put("name", d.deviceName); put("vendorId", d.vendorId); put("productId", d.productId)
        }) }
        call.resolve(JSObject().put("devices", result))
    }

    @PluginMethod
    fun connect(call: PluginCall) {
        val id = call.getString("deviceId")?.toIntOrNull() ?: return call.reject("USB device ID required")
        val manager = context.getSystemService(Context.USB_SERVICE) as UsbManager
        val device = manager.deviceList.values.firstOrNull { it.deviceId == id } ?: return call.reject("USB device no longer available")
        if (manager.hasPermission(device)) { openDevice(call, device); return }
        pendingCall = call
        if (!receiverRegistered) {
            val filter = IntentFilter(permissionAction)
            if (Build.VERSION.SDK_INT >= 33) context.registerReceiver(permissionReceiver, filter, Context.RECEIVER_NOT_EXPORTED) else @Suppress("DEPRECATION") context.registerReceiver(permissionReceiver, filter)
            receiverRegistered = true
        }
        val flags = if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0
        val intent = PendingIntent.getBroadcast(context, 0, Intent(permissionAction).setPackage(context.packageName), flags)
        manager.requestPermission(device, intent)
    }

    private fun openDevice(call: PluginCall, device: UsbDevice) {
        try {
            val manager = context.getSystemService(Context.USB_SERVICE) as UsbManager
            val devConn = manager.openDevice(device) ?: throw IOException("Unable to open USB device")
            var chosenInterface: UsbInterface? = null
            var endpoint: UsbEndpoint? = null
            for (i in 0 until device.interfaceCount) {
                val intf = device.getInterface(i)
                for (e in 0 until intf.endpointCount) {
                    val ep = intf.getEndpoint(e)
                    if (ep.direction == UsbConstants.USB_DIR_OUT && ep.type == UsbConstants.USB_ENDPOINT_XFER_BULK) { chosenInterface = intf; endpoint = ep; break }
                }
                if (endpoint != null) break
            }
            if (chosenInterface == null || endpoint == null) { devConn.close(); throw IOException("No bulk OUT endpoint found; device may not support raw USB printing") }
            if (!devConn.claimInterface(chosenInterface, true)) { devConn.close(); throw IOException("Could not claim USB interface") }
            connection?.close(); connection = devConn; activeInterface = chosenInterface; outEndpoint = endpoint
            call.resolve(JSObject().put("connected", true).put("name", device.deviceName).put("deviceId", device.deviceId).put("vendorId", device.vendorId).put("productId", device.productId))
        } catch (e: Exception) { call.reject("USB connect failed: ${e.message}", e) }
    }

    @PluginMethod
    fun send(call: PluginCall) {
        val encoded = call.getString("base64") ?: return call.reject("Base64 payload required")
        try {
            val conn = connection ?: throw IOException("No USB printer connection")
            val endpoint = outEndpoint ?: throw IOException("USB OUT endpoint missing")
            val bytes = Base64.decode(encoded, Base64.DEFAULT)
            var offset = 0
            while (offset < bytes.size) {
                val chunkSize = minOf(bytes.size - offset, endpoint.maxPacketSize.coerceAtLeast(64) * 16)
                val sent = conn.bulkTransfer(endpoint, bytes, offset, chunkSize, 5000)
                if (sent <= 0) throw IOException("USB transfer failed at byte $offset")
                offset += sent
            }
            call.resolve(JSObject().put("bytesWritten", offset))
        } catch (e: Exception) { call.reject("USB send failed: ${e.message}", e) }
    }

    @PluginMethod
    fun disconnect(call: PluginCall) {
        try { activeInterface?.let { connection?.releaseInterface(it) }; connection?.close(); connection = null; activeInterface = null; outEndpoint = null; call.resolve(JSObject().put("disconnected", true)) }
        catch (e: Exception) { connection = null; call.reject("USB disconnect failed: ${e.message}", e) }
    }

    override fun handleOnDestroy() {
        try { activeInterface?.let { connection?.releaseInterface(it) }; connection?.close() } catch (_: Exception) { }
        connection = null
        if (receiverRegistered) try { context.unregisterReceiver(permissionReceiver) } catch (_: Exception) { }
        receiverRegistered = false
        pendingCall = null
    }
}
