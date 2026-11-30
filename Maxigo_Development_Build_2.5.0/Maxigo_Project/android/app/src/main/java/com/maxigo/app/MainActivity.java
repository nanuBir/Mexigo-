package com.maxigo.app;

import com.getcapacitor.BridgeActivity;
import com.maxigo.printer.MaxigoBluetoothSppPlugin;
import com.maxigo.printer.MaxigoUsbPrinterPlugin;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(android.os.Bundle savedInstanceState) {
        registerPlugin(MaxigoBluetoothSppPlugin.class);
        registerPlugin(MaxigoUsbPrinterPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
