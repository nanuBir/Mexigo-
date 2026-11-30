package com.maxigo.printer

import android.util.Base64
import com.getcapacitor.*
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.IOException
import java.net.InetSocketAddress
import java.net.Socket
import java.util.concurrent.Executors

/** Raw TCP print bridge for LAN printers (commonly port 9100). */
@CapacitorPlugin(name = "MaxigoLanPrinter")
class MaxigoLanPrinterPlugin : Plugin() {
    private val io = Executors.newSingleThreadExecutor()
    @Volatile private var socket: Socket? = null

    @PluginMethod
    fun connect(call: PluginCall) {
        val host = call.getString("host")?.trim().orEmpty()
        val port = call.getInt("port", 9100) ?: 9100
        if (host.isBlank()) return call.reject("Printer IP address or hostname is required")
        if (port !in 1..65535) return call.reject("Port must be between 1 and 65535")
        io.execute {
            try {
                val next = Socket()
                next.connect(InetSocketAddress(host, port), 5000)
                next.soTimeout = 5000
                socket?.close()
                socket = next
                call.resolve(JSObject().put("connected", true).put("host", host).put("port", port))
            } catch (e: Exception) { call.reject("LAN printer connection failed: ${e.message}", e) }
        }
    }

    @PluginMethod
    fun send(call: PluginCall) {
        val encoded = call.getString("base64") ?: return call.reject("Base64 payload required")
        io.execute {
            try {
                val active = socket ?: throw IOException("No LAN printer connection")
                if (!active.isConnected || active.isClosed) throw IOException("LAN connection is closed")
                val bytes = Base64.decode(encoded, Base64.DEFAULT)
                active.getOutputStream().write(bytes)
                active.getOutputStream().flush()
                call.resolve(JSObject().put("bytesWritten", bytes.size))
            } catch (e: Exception) { call.reject("LAN send failed: ${e.message}", e) }
        }
    }

    @PluginMethod
    fun disconnect(call: PluginCall) {
        io.execute {
            try { socket?.close(); socket = null; call.resolve(JSObject().put("disconnected", true)) }
            catch (e: Exception) { socket = null; call.reject("LAN disconnect failed: ${e.message}", e) }
        }
    }

    override fun handleOnDestroy() {
        try { socket?.close() } catch (_: Exception) { }
        socket = null
        io.shutdownNow()
    }
}
