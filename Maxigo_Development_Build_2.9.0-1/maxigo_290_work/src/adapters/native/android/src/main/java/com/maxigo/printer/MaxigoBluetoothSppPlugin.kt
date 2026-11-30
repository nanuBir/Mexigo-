package com.maxigo.printer

import android.Manifest
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothDevice
import android.bluetooth.BluetoothSocket
import android.os.Build
import android.util.Base64
import com.getcapacitor.*
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.IOException
import java.util.UUID
import java.util.concurrent.Executors

@CapacitorPlugin(
    name = "MaxigoBluetoothSPP",
    permissions = [Permission(alias = "bluetooth", strings = [Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.BLUETOOTH_SCAN])]
)
class MaxigoBluetoothSppPlugin : Plugin() {
    private val executor = Executors.newSingleThreadExecutor()
    private var socket: BluetoothSocket? = null
    private val sppUuid = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB")

    @PluginMethod
    fun scanPaired(call: PluginCall) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !hasPermission("bluetooth")) {
            requestPermissionForAlias("bluetooth", call, "scanPermissionCallback")
            return
        }
        scanGranted(call)
    }

    @PermissionCallback
    private fun scanPermissionCallback(call: PluginCall) {
        if (hasPermission("bluetooth")) scanGranted(call) else call.reject("Bluetooth permission denied")
    }

    private fun scanGranted(call: PluginCall) {
        try {
            val adapter = BluetoothAdapter.getDefaultAdapter() ?: return call.reject("Bluetooth is not available on this device")
            val devices = adapter.bondedDevices.map { device -> JSObject().apply {
                put("name", device.name ?: "Unnamed device")
                put("address", device.address)
            } }
            val array = JSArray()
            devices.forEach { array.put(it) }
            call.resolve(JSObject().put("devices", array))
        } catch (e: SecurityException) { call.reject("Bluetooth permission required", e) }
    }

    @PluginMethod
    fun connect(call: PluginCall) {
        val address = call.getString("address") ?: return call.reject("Device address required")
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !hasPermission("bluetooth")) {
            requestPermissionForAlias("bluetooth", call, "connectPermissionCallback")
            return
        }
        connectGranted(call, address)
    }

    @PermissionCallback
    private fun connectPermissionCallback(call: PluginCall) {
        val address = call.getString("address") ?: return call.reject("Device address required")
        if (hasPermission("bluetooth")) connectGranted(call, address) else call.reject("Bluetooth permission denied")
    }

    private fun connectGranted(call: PluginCall, address: String) {
        executor.execute {
            try {
                val adapter = BluetoothAdapter.getDefaultAdapter() ?: throw IOException("Bluetooth unavailable")
                adapter.cancelDiscovery()
                val device: BluetoothDevice = adapter.getRemoteDevice(address)
                val newSocket = device.createRfcommSocketToServiceRecord(sppUuid)
                newSocket.connect()
                socket?.close(); socket = newSocket
                call.resolve(JSObject().put("connected", true).put("name", device.name ?: "Bluetooth printer").put("address", address))
            } catch (e: Exception) { call.reject("SPP connection failed: ${e.message}", e) }
        }
    }

    @PluginMethod
    fun send(call: PluginCall) {
        val encoded = call.getString("base64") ?: return call.reject("Base64 payload required")
        executor.execute {
            try {
                val active = socket ?: throw IOException("No connected SPP socket")
                if (!active.isConnected) throw IOException("SPP socket disconnected")
                val bytes = Base64.decode(encoded, Base64.DEFAULT)
                active.outputStream.write(bytes)
                active.outputStream.flush()
                call.resolve(JSObject().put("bytesWritten", bytes.size))
            } catch (e: Exception) { call.reject("SPP send failed: ${e.message}", e) }
        }
    }

    @PluginMethod
    fun disconnect(call: PluginCall) {
        executor.execute {
            try { socket?.close(); socket = null; call.resolve(JSObject().put("disconnected", true)) }
            catch (e: Exception) { socket = null; call.reject("SPP disconnect failed: ${e.message}", e) }
        }
    }

    override fun handleOnDestroy() {
        try { socket?.close() } catch (_: IOException) { }
        socket = null
        executor.shutdown()
    }
}
